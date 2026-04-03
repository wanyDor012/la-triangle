export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const FALLBACK_SNACKS = [
  { id: "s1", name: "Galette", price: "2 000 FC", category: "snack", sortOrder: 0, isActive: true },
  { id: "s2", name: "Chips", price: "1 000 - 2 000 FC", category: "snack", sortOrder: 1, isActive: true },
  { id: "s3", name: "Saucisse", price: "3 000 FC", category: "snack", sortOrder: 2, isActive: true },
  { id: "s4", name: "Chikwang", price: "1 500 FC", category: "snack", sortOrder: 3, isActive: true },
  { id: "s5", name: "Jus mixte", price: "6 000 FC", category: "snack", sortOrder: 4, isActive: true },
  { id: "s6", name: "Jus de fraise", price: "6 000 FC", category: "snack", sortOrder: 5, isActive: true },
  { id: "s7", name: "Jus de canne", price: "2 000 FC", category: "snack", sortOrder: 6, isActive: true },
  { id: "s8", name: "Jus d'ananas", price: "3 500 FC", category: "snack", sortOrder: 7, isActive: true },
  { id: "s9", name: "Arachide", price: "2 000 FC", category: "snack", sortOrder: 8, isActive: true },
  { id: "s10", name: "Croquettes", price: "2 000 FC", category: "snack", sortOrder: 9, isActive: true },
  { id: "s11", name: "Biscuit", price: "5 000 FC", category: "snack", sortOrder: 10, isActive: true },
];

const FALLBACK_BEERS = [
  { id: "b1", name: "Tembo", price: "8 000 FC", category: "beer", sortOrder: 0, isActive: true },
  { id: "b2", name: "Doppel", price: "6 500 FC", category: "beer", sortOrder: 1, isActive: true },
  { id: "b3", name: "33", price: "6 500 FC", category: "beer", sortOrder: 2, isActive: true },
  { id: "b4", name: "Simba", price: "6 500 FC", category: "beer", sortOrder: 3, isActive: true },
  { id: "b5", name: "Mutzig", price: "6 000 FC", category: "beer", sortOrder: 4, isActive: true },
  { id: "b6", name: "Primus", price: "4 000 FC", category: "beer", sortOrder: 5, isActive: true },
  { id: "b7", name: "Club", price: "4 000 FC", category: "beer", sortOrder: 6, isActive: true },
  { id: "b8", name: "Amstel", price: "3 500 FC", category: "beer", sortOrder: 7, isActive: true },
  { id: "b9", name: "Beaufort", price: "4 500 FC", category: "beer", sortOrder: 8, isActive: true },
  { id: "b10", name: "Guinness", price: "4 500 FC", category: "beer", sortOrder: 9, isActive: true },
  { id: "b11", name: "Virunga", price: "3 500 FC", category: "beer", sortOrder: 10, isActive: true },
  { id: "b12", name: "Gatano", price: "5 000 FC", category: "beer", sortOrder: 11, isActive: true },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const where: Record<string, unknown> = { isActive: true };
    if (category && category !== "all") {
      where.category = category;
    }

    const items = await prisma.menuItem.findMany({
      where,
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
    });

    if (items.length > 0) {
      return NextResponse.json({ items });
    }

    // Fallback to hardcoded items
    const fallback = [...FALLBACK_SNACKS, ...FALLBACK_BEERS];
    const filtered = category && category !== "all"
      ? fallback.filter((i) => i.category === category)
      : fallback;
    return NextResponse.json({ items: filtered });
  } catch (error) {
    console.error("Failed to fetch menu items:", error);
    const fallback = [...FALLBACK_SNACKS, ...FALLBACK_BEERS];
    return NextResponse.json({ items: fallback });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, price, category } = body;

    if (!name || !price || !category) {
      return NextResponse.json(
        { error: "name, price, and category are required" },
        { status: 400 }
      );
    }

    const item = await prisma.menuItem.create({
      data: {
        name,
        price,
        category,
        sortOrder: body.sortOrder || 0,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("Failed to create menu item:", error);
    return NextResponse.json(
      { error: "Failed to create menu item" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;

    if (!id) {
      return NextResponse.json(
        { error: "id is required" },
        { status: 400 }
      );
    }

    const item = await prisma.menuItem.update({
      where: { id },
      data,
    });

    return NextResponse.json({ item });
  } catch (error) {
    console.error("Failed to update menu item:", error);
    return NextResponse.json(
      { error: "Failed to update menu item" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "id is required" },
        { status: 400 }
      );
    }

    await prisma.menuItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete menu item:", error);
    return NextResponse.json(
      { error: "Failed to delete menu item" },
      { status: 500 }
    );
  }
}
