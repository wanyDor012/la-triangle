export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59);

  const [todayBookings, monthRevenue, pendingBookings, totalServices, recentBookings] =
    await Promise.all([
      prisma.booking.count({
        where: { date: { gte: today, lt: tomorrow } },
      }),
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: "successful",
          createdAt: { gte: startOfMonth, lte: endOfMonth },
        },
      }),
      prisma.booking.count({
        where: { status: "pending" },
      }),
      prisma.service.count({
        where: { isActive: true },
      }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { service: true },
      }),
    ]);

  return NextResponse.json({
    todayBookings,
    monthRevenue: monthRevenue._sum.amount || 0,
    pendingBookings,
    totalServices,
    recentBookings,
  });
}
