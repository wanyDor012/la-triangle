export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const FALLBACK_SERVICES = [
  {
    id: "svc-playground",
    nameFr: "Aire de Jeux",
    nameEn: "Playground",
    descriptionFr:
      "Un espace de jeux sécurisé et amusant pour les enfants de tous âges.",
    descriptionEn:
      "A safe and fun play area for children of all ages.",
    pricePerHour: 10,
    category: "leisure",
    image: "/images/services/playground.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "svc-photo",
    nameFr: "Espace Photo",
    nameEn: "Photo Space",
    descriptionFr:
      "Des décors uniques pour vos séances photo en plein air.",
    descriptionEn:
      "Unique backdrops for your outdoor photo sessions.",
    pricePerHour: 15,
    category: "leisure",
    image: "/images/services/photo.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "svc-sport",
    nameFr: "Coaching Sportif",
    nameEn: "Sports Coaching",
    descriptionFr:
      "Entraînement personnalisé avec nos coachs professionnels.",
    descriptionEn:
      "Personalized training with our professional coaches.",
    pricePerHour: 20,
    category: "sport",
    image: "/images/services/sport.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "svc-event",
    nameFr: "Location Espace Événement",
    nameEn: "Event Space Rental",
    descriptionFr:
      "Louez notre espace pour vos événements privés et célébrations.",
    descriptionEn:
      "Rent our space for your private events and celebrations.",
    pricePerHour: 50,
    category: "event",
    image: "/images/services/event.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "svc-relaxation",
    nameFr: "Espace Détente",
    nameEn: "Relaxation Area",
    descriptionFr:
      "Un cadre paisible pour vous détendre en pleine nature.",
    descriptionEn:
      "A peaceful setting to relax in nature.",
    pricePerHour: 8,
    category: "relaxation",
    image: "/images/services/relaxation.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });

    if (services.length > 0) {
      return NextResponse.json({ services });
    }

    // If DB returns empty, use fallback
    return NextResponse.json({ services: FALLBACK_SERVICES });
  } catch (error) {
    console.error("Failed to fetch services from DB:", error);
    return NextResponse.json({ services: FALLBACK_SERVICES });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    if (data.pricePerHour !== undefined) {
      data.pricePerHour = parseFloat(data.pricePerHour);
    }

    const service = await prisma.service.update({
      where: { id },
      data,
    });

    return NextResponse.json({ service });
  } catch (error) {
    console.error("Failed to update service:", error);
    return NextResponse.json(
      { error: "Failed to update service" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { nameFr, nameEn, descriptionFr, descriptionEn, pricePerHour, category, image } = body;

    if (!nameFr || !nameEn || !descriptionFr || !descriptionEn || !pricePerHour || !category) {
      return NextResponse.json(
        { error: "Missing required fields: nameFr, nameEn, descriptionFr, descriptionEn, pricePerHour, category" },
        { status: 400 }
      );
    }

    const service = await prisma.service.create({
      data: {
        nameFr,
        nameEn,
        descriptionFr,
        descriptionEn,
        pricePerHour: parseFloat(pricePerHour),
        category,
        image: image || null,
      },
    });

    return NextResponse.json({ service }, { status: 201 });
  } catch (error) {
    console.error("Failed to create service:", error);
    return NextResponse.json(
      { error: "Failed to create service" },
      { status: 500 }
    );
  }
}
