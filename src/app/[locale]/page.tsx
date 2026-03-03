"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Baby,
  Camera,
  TreePine,
  Coffee,
  Dumbbell,
  Star,
  MapPin,
  ArrowRight,
  Quote,
} from "lucide-react";

const serviceIcons = [
  { icon: Baby, color: "bg-pink-100 text-pink-600", key: "kids" },
  { icon: Camera, color: "bg-blue-100 text-blue-600", key: "photo" },
  { icon: TreePine, color: "bg-green-100 text-green-600", key: "relaxation" },
  { icon: Coffee, color: "bg-amber-100 text-amber-600", key: "snacks" },
  { icon: Dumbbell, color: "bg-purple-100 text-purple-600", key: "fitness" },
];

const serviceLabels: Record<string, { fr: string; en: string }> = {
  kids: { fr: "Aire de jeux enfants", en: "Kids Play Area" },
  photo: { fr: "Espace Photo", en: "Photo Space" },
  relaxation: { fr: "Détente & Nature", en: "Relaxation & Nature" },
  snacks: { fr: "Snacks & Boissons", en: "Snacks & Drinks" },
  fitness: { fr: "Sport & Fitness", en: "Sports & Fitness" },
};

export default function HomePage() {
  const t = useTranslations("home");
  const tServices = useTranslations("services");

  const testimonials = [
    { name: t("t1_name"), text: t("t1_text") },
    { name: t("t2_name"), text: t("t2_text") },
    { name: t("t3_name"), text: t("t3_text") },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
            {t("hero_title")}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10">
            {t("hero_subtitle")}
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg"
          >
            {t("book_now")}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Decorative bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="#FFF8F0"
            />
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
            {t("our_services")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t("services_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {serviceIcons.map(({ icon: Icon, color, key }) => (
            <Link
              key={key}
              href="/services"
              className="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
            >
              <div className={`${color} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-dark text-center">
                {tServices(`categories.${key === "snacks" ? "kids" : key}`) ||
                  serviceLabels[key]?.fr}
              </h3>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-outline inline-flex items-center gap-2">
            {t("our_services")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-primary-dark py-16">
        <div className="section-padding !py-0">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              {t("testimonials")}
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              {t("testimonials_subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <Quote className="h-8 w-8 text-secondary mb-4" />
                <p className="text-white/90 mb-6 leading-relaxed">{item.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-sm">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{item.name}</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="h-3.5 w-3.5 text-secondary fill-secondary"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
            {t("find_us")}
          </h2>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin className="h-5 w-5 text-primary" />
            <span>Goma, Nord-Kivu, RDC</span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <iframe
            title="La Triangle Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63800.27!2d29.2!3d-1.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19ddb692a17f097d%3A0x68c1ce1c5e44b4e2!2sGoma!5e0!3m2!1sfr!2scd!4v1700000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </section>
    </>
  );
}
