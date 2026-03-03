export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { initializePayment, generateTxRef } from "@/lib/flutterwave";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId } = body;

    if (!bookingId) {
      return NextResponse.json(
        { error: "bookingId is required" },
        { status: 400 }
      );
    }

    // Fetch the booking
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { service: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.paymentStatus === "paid") {
      return NextResponse.json(
        { error: "Booking is already paid" },
        { status: 400 }
      );
    }

    // Generate transaction reference
    const txRef = generateTxRef(bookingId);

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount: booking.totalPrice,
        method: "flutterwave",
        provider: "flutterwave",
        transactionRef: txRef,
        status: "pending",
      },
    });

    // Determine the redirect URL after payment
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const redirectUrl = `${baseUrl}/api/payments/callback?tx_ref=${txRef}`;

    // Initialize Flutterwave payment
    const { paymentUrl } = await initializePayment({
      txRef,
      amount: booking.totalPrice,
      currency: "USD",
      redirectUrl,
      customerEmail: booking.customerEmail || "guest@latriangle.com",
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      title: `La Triangle - ${booking.service?.nameFr || "Booking"}`,
      description: `Réservation #${bookingId}`,
    });

    return NextResponse.json({
      paymentUrl,
      paymentId: payment.id,
      txRef,
    });
  } catch (error) {
    console.error("Failed to initiate payment:", error);
    return NextResponse.json(
      { error: "Failed to initiate payment" },
      { status: 500 }
    );
  }
}
