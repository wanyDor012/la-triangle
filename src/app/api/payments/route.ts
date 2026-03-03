export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const where = status && status !== "all" ? { status } : {};

  const payments = await prisma.payment.findMany({
    where,
    include: { booking: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(payments);
}
