export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyTransaction } from "@/lib/flutterwave";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const txRef = searchParams.get("tx_ref");
  const status = searchParams.get("status");
  const transactionId = searchParams.get("transaction_id");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  if (!txRef) {
    return NextResponse.redirect(`${baseUrl}/booking?payment=error`);
  }

  // Find the payment
  const payment = await prisma.payment.findFirst({
    where: { transactionRef: txRef },
    include: { booking: true },
  });

  if (!payment) {
    return NextResponse.redirect(`${baseUrl}/booking?payment=error`);
  }

  if (status === "successful" && transactionId) {
    try {
      const verification = await verifyTransaction(transactionId);

      if (verification.status === "successful" && verification.amount >= payment.amount) {
        await prisma.payment.update({
          where: { id: payment.id },
          data: {
            status: "successful",
            flutterwaveRef: verification.flutterwaveRef || transactionId,
          },
        });

        await prisma.booking.update({
          where: { id: payment.bookingId },
          data: {
            paymentStatus: "paid",
            status: "confirmed",
          },
        });

        return NextResponse.redirect(
          `${baseUrl}/booking?payment=success&ref=${payment.bookingId}`
        );
      }
    } catch (error) {
      console.error("Payment callback verification error:", error);
    }
  }

  // Payment failed or was cancelled
  await prisma.payment.update({
    where: { id: payment.id },
    data: { status: "failed" },
  });

  return NextResponse.redirect(
    `${baseUrl}/booking?payment=failed&ref=${payment.bookingId}`
  );
}
