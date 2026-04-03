export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where = status && status !== "all" ? { status } : {};

    const bookings = await prisma.booking.findMany({
      where,
      include: { service: true, payment: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const rateLimited = rateLimit(request, { limit: 5, windowMs: 60_000 });
  if (rateLimited) return rateLimited;

  try {
    const body = await request.json();

    const {
      serviceId,
      customerName,
      customerPhone,
      customerEmail,
      date,
      startTime,
      durationHours,
    } = body;

    // Validate required fields
    if (!serviceId) {
      return NextResponse.json(
        { error: "serviceId is required" },
        { status: 400 }
      );
    }
    if (!customerName || !customerName.trim()) {
      return NextResponse.json(
        { error: "customerName is required" },
        { status: 400 }
      );
    }
    if (!customerPhone || !customerPhone.trim()) {
      return NextResponse.json(
        { error: "customerPhone is required" },
        { status: 400 }
      );
    }
    if (!date) {
      return NextResponse.json(
        { error: "date is required" },
        { status: 400 }
      );
    }
    if (!startTime) {
      return NextResponse.json(
        { error: "startTime is required" },
        { status: 400 }
      );
    }
    if (!durationHours || durationHours < 1 || durationHours > 8) {
      return NextResponse.json(
        { error: "durationHours must be between 1 and 8" },
        { status: 400 }
      );
    }

    // Fetch the service to get the price
    let pricePerHour: number;

    try {
      const service = await prisma.service.findUnique({
        where: { id: serviceId },
      });

      if (service) {
        pricePerHour = service.pricePerHour;
      } else {
        // Fallback: check if it's one of our hardcoded service IDs
        const fallbackPrices: Record<string, number> = {
          "svc-playground": 2,
          "svc-photo": 25,
          "svc-event": 0,
          "svc-relaxation": 0,
        };
        pricePerHour = fallbackPrices[serviceId] || 2;
      }
    } catch {
      // DB error - use fallback pricing
      const fallbackPrices: Record<string, number> = {
        "svc-playground": 2,
        "svc-photo": 25,
        "svc-event": 0,
        "svc-relaxation": 0,
      };
      pricePerHour = fallbackPrices[serviceId] || 10;
    }

    const totalPrice = pricePerHour * parseInt(String(durationHours), 10);

    const booking = await prisma.booking.create({
      data: {
        serviceId,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail?.trim() || null,
        date: new Date(date),
        startTime,
        durationHours: parseInt(String(durationHours), 10),
        totalPrice,
        status: "pending",
        paymentStatus: "pending",
      },
      include: { service: true },
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "id and status are required" },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.update({
      where: { id },
      data: { status },
      include: { service: true },
    });

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Failed to update booking:", error);
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 }
    );
  }
}
