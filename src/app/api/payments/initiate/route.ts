export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { initializePayment, generateTxRef, type PaymentMethod } from "@/lib/flutterwave";
import { rateLimit } from "@/lib/rate-limit";

const VALID_METHODS: PaymentMethod[] = ["card", "mpesa", "airtel", "orange", "cash"];

export async function POST(request: NextRequest) {
  const rateLimited = rateLimit(request, { limit: 5, windowMs: 60_000 });
  if (rateLimited) return rateLimited;

  try {
    const body = await request.json();
    const { bookingId, paymentMethod = "card" } = body;

    if (!bookingId) {
      return NextResponse.json(
        { error: "bookingId is required" },
        { status: 400 }
      );
    }

    if (!VALID_METHODS.includes(paymentMethod)) {
      return NextResponse.json(
        { error: "Invalid payment method" },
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

    // Handle cash / pay-on-arrival
    if (paymentMethod === "cash") {
      const payment = await prisma.payment.create({
        data: {
          bookingId,
          amount: booking.totalPrice,
          method: "cash",
          provider: null,
          transactionRef: null,
          status: "pending",
        },
      });

      await prisma.booking.update({
        where: { id: bookingId },
        data: { status: "confirmed", paymentStatus: "pending" },
      });

      return NextResponse.json({
        paymentUrl: null,
        paymentId: payment.id,
        txRef: null,
        method: "cash",
      });
    }

    // Generate transaction reference for online payments
    const txRef = generateTxRef(bookingId);

    // Map method to provider name
    const providerName = paymentMethod === "card" ? "flutterwave" : `flutterwave_${paymentMethod}`;

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount: booking.totalPrice,
        method: paymentMethod,
        provider: providerName,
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
      paymentMethod,
    });

    return NextResponse.json({
      paymentUrl,
      paymentId: payment.id,
      txRef,
      method: paymentMethod,
    });
  } catch (error) {
    console.error("Failed to initiate payment:", error);
    return NextResponse.json(
      { error: "Failed to initiate payment" },
      { status: 500 }
    );
  }
}
