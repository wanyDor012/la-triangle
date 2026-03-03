"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Baby,
  Camera,
  TreePine,
  Dumbbell,
  Armchair,
  ArrowRight,
} from "lucide-react";

interface Service {
  key: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  price: number;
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
    price: 5,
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
    price: 10,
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
    price: 3,
    nameFr: "Espace Détente",
    nameEn: "Relaxation Area",
    descFr:
      "Un cadre verdoyant et paisible pour vous relaxer en plein air, lire ou simplement profiter de la nature.",
    descEn:
      "A green and peaceful setting to relax outdoors, read or simply enjoy nature.",
  },
  {
    key: "fitness",
    icon: Dumbbell,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    price: 8,
    nameFr: "Coaching Sportif",
    nameEn: "Fitness Coaching",
    descFr:
      "Des séances de coaching sportif en plein air avec un coach professionnel. Remise en forme garantie.",
    descEn:
      "Outdoor fitness coaching sessions with a professional coach. Get in shape guaranteed.",
  },
  {
    key: "events",
    icon: Armchair,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    price: 15,
    nameFr: "Location Espace Événements",
    nameEn: "Event Space Rental",
    descFr:
      "Louez notre espace pour vos événements privés : fêtes, réunions, célébrations en plein air.",
    descEn:
      "Rent our space for private events: parties, meetings, outdoor celebrations.",
  },
];

const snackMenu = [
  { name: "Lait", price: 1 },
  { name: "Jus frais", price: 2 },
  { name: "Gateau", price: 3 },
  { name: "Bière", price: 2 },
  { name: "Eau", price: 0.5 },
];

export default function ServicesPage() {
  const t = useTranslations("services");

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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.key}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100"
              >
                {/* Placeholder image area */}
                <div
                  className={`${service.bgColor} h-48 flex items-center justify-center`}
                >
                  <Icon className={`h-20 w-20 ${service.color} opacity-40`} />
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
                      <span className="text-2xl font-bold text-primary">
                        ${service.price}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {t("per_hour")}
                      </span>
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

          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="text-left px-6 py-4 font-semibold">Item</th>
                  <th className="text-right px-6 py-4 font-semibold">
                    Prix (USD)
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
                    <td className="px-6 py-4 text-dark font-medium">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-right text-primary font-bold">
                      ${item.price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
