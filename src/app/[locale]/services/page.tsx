"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Baby,
  Camera,
  TreePine,
  Armchair,
  ArrowRight,
} from "lucide-react";

interface Service {
  key: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  price: number | null;
  priceType: "per_hour" | "per_hour_per_kid" | "free" | "on_quote";
  image: string;
  nameEn: string;
  nameFr: string;
  descEn: string;
  descFr: string;
}

const services: Service[] = [
  {
    key: "kids",
    icon: Baby,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    price: 2,
    priceType: "per_hour_per_kid",
    image: "/images/enfants/enfants-1.jpeg",
    nameFr: "Aire de jeux enfants",
    nameEn: "Kids Play Area",
    descFr:
      "Un espace sécurisé et amusant pour les enfants avec balançoires, toboggans et jeux en plein air.",
    descEn:
      "A safe and fun space for kids with swings, slides and outdoor games.",
  },
  {
    key: "photo",
    icon: Camera,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    price: 25,
    priceType: "per_hour",
    image: "/images/espace-photo/photo-1.jpeg",
    nameFr: "Espace Photo",
    nameEn: "Photo Space",
    descFr:
      "Des décors naturels aménagés pour vos shootings photos, mariages, anniversaires et événements.",
    descEn:
      "Beautifully arranged natural settings for photo shoots, weddings, birthdays and events.",
  },
  {
    key: "relaxation",
    icon: TreePine,
    color: "text-green-600",
    bgColor: "bg-green-50",
    price: 0,
    priceType: "free",
    image: "/images/detente/detente-1.jpeg",
    nameFr: "Espace Détente",
    nameEn: "Relaxation Area",
    descFr:
      "Un cadre verdoyant et paisible pour vous relaxer en plein air. Gratuit avec toute consommation.",
    descEn:
      "A green and peaceful setting to relax outdoors. Free with any purchase.",
  },
  {
    key: "events",
    icon: Armchair,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    price: null,
    priceType: "on_quote",
    image: "/images/detente/detente-2.jpeg",
    nameFr: "Location Espace Événements",
    nameEn: "Event Space Rental",
    descFr:
      "Louez notre espace pour vos événements privés : fêtes, réunions, célébrations en plein air. Prix à discuter.",
    descEn:
      "Rent our space for private events: parties, meetings, outdoor celebrations. Price on request.",
  },
];

const defaultSnackMenu = [
  { name: "Galette", price: "2 000 FC" },
  { name: "Chips", price: "1 000 - 2 000 FC" },
  { name: "Saucisse", price: "3 000 FC" },
  { name: "Chikwang", price: "1 500 FC" },
  { name: "Jus mixte", price: "6 000 FC" },
  { name: "Jus de fraise", price: "6 000 FC" },
  { name: "Jus de canne", price: "2 000 FC" },
  { name: "Jus d'ananas", price: "3 500 FC" },
  { name: "Arachide", price: "2 000 FC" },
  { name: "Croquettes", price: "2 000 FC" },
  { name: "Biscuit", price: "5 000 FC" },
];

const defaultBeerMenu = [
  { name: "Tembo", price: "8 000 FC" },
  { name: "Doppel", price: "6 500 FC" },
  { name: "33", price: "6 500 FC" },
  { name: "Simba", price: "6 500 FC" },
  { name: "Mutzig", price: "6 000 FC" },
  { name: "Primus", price: "4 000 FC" },
  { name: "Club", price: "4 000 FC" },
  { name: "Amstel", price: "3 500 FC" },
  { name: "Beaufort", price: "4 500 FC" },
  { name: "Guinness", price: "4 500 FC" },
  { name: "Virunga", price: "3 500 FC" },
  { name: "Gatano", price: "5 000 FC" },
];

export default function ServicesPage() {
  const t = useTranslations("services");
  const [snackMenu, setSnackMenu] = useState(defaultSnackMenu);
  const [beerMenu, setBeerMenu] = useState(defaultBeerMenu);

  useEffect(() => {
    fetch("/api/menu")
      .then((res) => res.json())
      .then((data) => {
        const items = data.items || [];
        if (items.length > 0) {
          const snacks = items
            .filter((i: { category: string }) => i.category === "snack")
            .map((i: { name: string; price: string }) => ({ name: i.name, price: i.price }));
          const beers = items
            .filter((i: { category: string }) => i.category === "beer")
            .map((i: { name: string; price: string }) => ({ name: i.name, price: i.price }));
          if (snacks.length > 0) setSnackMenu(snacks);
          if (beers.length > 0) setBeerMenu(beers);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            {t("title")}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.key}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100"
              >
                {/* Real image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.nameFr}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className={`${service.bgColor} p-2.5 rounded-xl shrink-0`}
                    >
                      <Icon className={`h-6 w-6 ${service.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-dark">
                        {service.nameFr}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.descFr}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      {service.priceType === "free" ? (
                        <>
                          <span className="text-2xl font-bold text-green-600">
                            Gratuit*
                          </span>
                          <span className="text-gray-500 text-xs block">
                            {t("free_note")}
                          </span>
                        </>
                      ) : service.priceType === "on_quote" ? (
                        <span className="text-2xl font-bold text-primary">
                          {t("on_quote")}
                        </span>
                      ) : (
                        <>
                          <span className="text-2xl font-bold text-primary">
                            ${service.price}
                          </span>
                          <span className="text-gray-500 text-sm">
                            {t(service.priceType)}
                          </span>
                        </>
                      )}
                    </div>
                    <Link
                      href="/booking"
                      className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    >
                      {t("book")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Snack Menu Section */}
      <section className="bg-accent">
        <div className="section-padding">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
              {t("menu_title")}
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              {t("menu_subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Snacks & Drinks */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left px-5 py-3 font-semibold text-sm">Item</th>
                    <th className="text-right px-5 py-3 font-semibold text-sm">
                      Prix (FC)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {snackMenu.map((item, i) => (
                    <tr
                      key={item.name}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-accent/50 transition-colors`}
                    >
                      <td className="px-5 py-2.5 text-dark font-medium text-sm">
                        {item.name}
                      </td>
                      <td className="px-5 py-2.5 text-right text-primary font-bold text-sm">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Beers */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <table className="w-full">
                <thead>
                  <tr className="bg-amber-700 text-white">
                    <th className="text-left px-5 py-3 font-semibold text-sm">
                      {t("beer_title")}
                    </th>
                    <th className="text-right px-5 py-3 font-semibold text-sm">
                      Prix (FC)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {beerMenu.map((item, i) => (
                    <tr
                      key={item.name}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-accent/50 transition-colors`}
                    >
                      <td className="px-5 py-2.5 text-dark font-medium text-sm">
                        {item.name}
                      </td>
                      <td className="px-5 py-2.5 text-right text-amber-700 font-bold text-sm">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
