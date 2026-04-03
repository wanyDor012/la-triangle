import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcryptjs";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create admin
  const passwordHash = await bcrypt.hash("admin123", 12);
  await prisma.admin.upsert({
    where: { email: "latriangle40@gmail.com" },
    update: {},
    create: {
      email: "latriangle40@gmail.com",
      passwordHash,
      name: "Admin La Triangle",
    },
  });

  // Create services
  const services = [
    {
      nameFr: "Aire de jeux pour enfants",
      nameEn: "Kids Play Area",
      descriptionFr:
        "Un espace sécurisé et amusant pour les enfants avec des jeux variés, des balançoires et des toboggans dans un cadre verdoyant.",
      descriptionEn:
        "A safe and fun space for children with various games, swings, and slides in a green setting.",
      pricePerHour: 5,
      category: "kids",
      image: "/images/kids-play.jpg",
    },
    {
      nameFr: "Espace photo - Mariage",
      nameEn: "Photo Space - Wedding",
      descriptionFr:
        "Un cadre naturel magnifique pour vos photos de mariage. Verdure, lumière naturelle et décors élégants.",
      descriptionEn:
        "A beautiful natural setting for your wedding photos. Greenery, natural light, and elegant decor.",
      pricePerHour: 20,
      category: "photo",
      image: "/images/wedding-photo.jpg",
    },
    {
      nameFr: "Espace photo - Anniversaire",
      nameEn: "Photo Space - Birthday",
      descriptionFr:
        "Célébrez votre anniversaire dans un espace décoré et photogénique en plein air.",
      descriptionEn:
        "Celebrate your birthday in a decorated and photogenic outdoor space.",
      pricePerHour: 15,
      category: "photo",
      image: "/images/birthday-photo.jpg",
    },
    {
      nameFr: "Espace photo - Bridal Shower",
      nameEn: "Photo Space - Bridal Shower",
      descriptionFr:
        "Organisez votre bridal shower dans un cadre unique et verdoyant avec des décors personnalisés.",
      descriptionEn:
        "Host your bridal shower in a unique green setting with customized decor.",
      pricePerHour: 15,
      category: "photo",
      image: "/images/bridal-shower.jpg",
    },
    {
      nameFr: "Espace photo - Kitchen Party",
      nameEn: "Photo Space - Kitchen Party",
      descriptionFr:
        "Un espace convivial pour votre kitchen party avec décoration et ambiance festive.",
      descriptionEn:
        "A friendly space for your kitchen party with festive decoration and atmosphere.",
      pricePerHour: 15,
      category: "photo",
      image: "/images/kitchen-party.jpg",
    },
    {
      nameFr: "Espace détente",
      nameEn: "Relaxation Space",
      descriptionFr:
        "Profitez de notre espace vert pour vous détendre, lire, méditer ou simplement profiter de la nature.",
      descriptionEn:
        "Enjoy our green space to relax, read, meditate, or simply enjoy nature.",
      pricePerHour: 3,
      category: "relaxation",
      image: "/images/relaxation.jpg",
    },
    {
      nameFr: "Coaching sportif",
      nameEn: "Fitness Coaching",
      descriptionFr:
        "Séances de coaching sportif en plein air avec un coach professionnel. Fitness, cardio, musculation.",
      descriptionEn:
        "Outdoor fitness coaching sessions with a professional coach. Fitness, cardio, strength training.",
      pricePerHour: 10,
      category: "fitness",
      image: "/images/fitness.jpg",
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: service.nameFr.toLowerCase().replace(/\s+/g, "-").slice(0, 20) },
      update: service,
      create: service,
    });
  }

  // Create sample gallery images
  const galleryImages = [
    { url: "/images/gallery/event-1.jpg", category: "events", captionFr: "Mariage au La Triangle", captionEn: "Wedding at La Triangle" },
    { url: "/images/gallery/event-2.jpg", category: "events", captionFr: "Fete d'anniversaire", captionEn: "Birthday party" },
    { url: "/images/gallery/kids-1.jpg", category: "kids", captionFr: "Aire de jeux", captionEn: "Play area" },
    { url: "/images/gallery/fitness-1.jpg", category: "fitness", captionFr: "Seance de coaching", captionEn: "Coaching session" },
    { url: "/images/gallery/nature-1.jpg", category: "nature", captionFr: "Espace vert", captionEn: "Green space" },
    { url: "/images/gallery/nature-2.jpg", category: "nature", captionFr: "Coucher de soleil", captionEn: "Sunset view" },
  ];

  for (const img of galleryImages) {
    await prisma.galleryImage.create({ data: img });
  }

  // Create menu items
  const snackItems = [
    { name: "Galette", price: "2 000 FC", category: "snack", sortOrder: 0 },
    { name: "Chips", price: "1 000 - 2 000 FC", category: "snack", sortOrder: 1 },
    { name: "Saucisse", price: "3 000 FC", category: "snack", sortOrder: 2 },
    { name: "Chikwang", price: "1 500 FC", category: "snack", sortOrder: 3 },
    { name: "Jus mixte", price: "6 000 FC", category: "snack", sortOrder: 4 },
    { name: "Jus de fraise", price: "6 000 FC", category: "snack", sortOrder: 5 },
    { name: "Jus de canne", price: "2 000 FC", category: "snack", sortOrder: 6 },
    { name: "Jus d'ananas", price: "3 500 FC", category: "snack", sortOrder: 7 },
    { name: "Arachide", price: "2 000 FC", category: "snack", sortOrder: 8 },
    { name: "Croquettes", price: "2 000 FC", category: "snack", sortOrder: 9 },
    { name: "Biscuit", price: "5 000 FC", category: "snack", sortOrder: 10 },
  ];

  const beerItems = [
    { name: "Tembo", price: "8 000 FC", category: "beer", sortOrder: 0 },
    { name: "Doppel", price: "6 500 FC", category: "beer", sortOrder: 1 },
    { name: "33", price: "6 500 FC", category: "beer", sortOrder: 2 },
    { name: "Simba", price: "6 500 FC", category: "beer", sortOrder: 3 },
    { name: "Mutzig", price: "6 000 FC", category: "beer", sortOrder: 4 },
    { name: "Primus", price: "4 000 FC", category: "beer", sortOrder: 5 },
    { name: "Club", price: "4 000 FC", category: "beer", sortOrder: 6 },
    { name: "Amstel", price: "3 500 FC", category: "beer", sortOrder: 7 },
    { name: "Beaufort", price: "4 500 FC", category: "beer", sortOrder: 8 },
    { name: "Guinness", price: "4 500 FC", category: "beer", sortOrder: 9 },
    { name: "Virunga", price: "3 500 FC", category: "beer", sortOrder: 10 },
    { name: "Gatano", price: "5 000 FC", category: "beer", sortOrder: 11 },
  ];

  for (const item of [...snackItems, ...beerItems]) {
    await prisma.menuItem.create({ data: item });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
