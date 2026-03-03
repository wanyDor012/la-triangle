export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyTransaction } from "@/lib/flutterwave";

const FLUTTERWAVE_WEBHOOK_SECRET = process.env.FLUTTERWAVE_WEBHOOK_SECRET || "";

export async function POST(request: NextRequest) {
  try {
    // Verify webhook signature if secret is configured
    if (FLUTTERWAVE_WEBHOOK_SECRET) {
      const signature = request.headers.get("verif-hash");
      if (signature !== FLUTTERWAVE_WEBHOOK_SECRET) {
        return NextResponse.json(
          { error: "Invalid webhook signature" },
          { status: 401 }
        );
      }
    }

    const body = await request.json();

    const { event, data } = body;

    // Only process successful charge events
    if (event !== "charge.completed" || data?.status !== "successful") {
      return NextResponse.json({ status: "ignored" });
    }

    const transactionId = String(data.id);
    const txRef = data.tx_ref as string;

    if (!txRef) {
      return NextResponse.json(
        { error: "Missing tx_ref" },
        { status: 400 }
      );
    }

    // Verify the transaction with Flutterwave
    const verification = await verifyTransaction(transactionId);

    if (verification.status !== "successful") {
      console.error("Transaction verification failed:", verification);
      return NextResponse.json(
        { error: "Transaction verification failed" },
        { status: 400 }
      );
    }

    // Find the payment by transaction reference
    const payment = await prisma.payment.findFirst({
      where: { transactionRef: txRef },
      include: { booking: true },
    });

    if (!payment) {
      console.error("Payment not found for tx_ref:", txRef);
      return NextResponse.json(
        { error: "Payment not found" },
        { status: 404 }
      );
    }

    // Verify the amount matches
    if (verification.amount < payment.amount) {
      console.error(
        `Amount mismatch: expected ${payment.amount}, got ${verification.amount}`
      );
      return NextResponse.json(
        { error: "Amount mismatch" },
        { status: 400 }
      );
    }

    // Update payment status
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "successful",
        flutterwaveRef: verification.flutterwaveRef || transactionId,
      },
    });

    // Update booking status
    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: {
        paymentStatus: "paid",
        status: "confirmed",
      },
    });

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
