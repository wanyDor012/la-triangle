"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";

const HERO_IMAGES = [
  "/images/detente/detente-1.jpeg",
  "/images/enfants/enfants-1.jpeg",
  "/images/espace-photo/photo-1.jpeg",
  "/images/detente/detente-3.jpeg",
  "/images/espace-photo/photo-4.jpeg",
  "/images/enfants/enfants-2.jpeg",
  "/images/detente/detente-5.jpeg",
  "/images/espace-photo/photo-5.jpeg",
];
import {
  Baby,
  Camera,
  TreePine,
  PartyPopper,
  Star,
  MapPin,
  ArrowRight,
  Quote,
  Clock,
  Phone,
} from "lucide-react";

const serviceCards = [
  {
    icon: Baby,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200",
    key: "kids",
    image: "/images/enfants/enfants-1.jpeg",
    priceFr: "2$/h par enfant",
    priceEn: "$2/h per kid",
  },
  {
    icon: Camera,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    key: "photo",
    image: "/images/espace-photo/photo-1.jpeg",
    priceFr: "25$/h",
    priceEn: "$25/h",
  },
  {
    icon: TreePine,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    key: "relaxation",
    image: "/images/detente/detente-1.jpeg",
    priceFr: "Gratuit*",
    priceEn: "Free*",
  },
  {
    icon: PartyPopper,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    key: "events",
    image: "/images/evenement/event-3.jpeg",
    priceFr: "Sur devis",
    priceEn: "On quote",
  },
];

const serviceLabels: Record<string, { fr: string; en: string; descFr: string; descEn: string }> = {
  kids: {
    fr: "Aire de jeux enfants",
    en: "Kids Play Area",
    descFr: "Espace sécurisé avec balançoires, toboggans et jeux",
    descEn: "Safe space with swings, slides and games",
  },
  photo: {
    fr: "Espace Photo",
    en: "Photo Space",
    descFr: "Décors naturels pour vos shootings et événements",
    descEn: "Natural settings for your photo shoots and events",
  },
  relaxation: {
    fr: "Détente & Nature",
    en: "Relaxation & Nature",
    descFr: "Cadre verdoyant pour se relaxer en plein air",
    descEn: "Green setting to relax outdoors",
  },
  events: {
    fr: "Événements",
    en: "Events",
    descFr: "Louez notre espace pour vos fêtes et célébrations",
    descEn: "Rent our space for your parties and celebrations",
  },
};

export default function HomePage() {
  const t = useTranslations("home");
  const locale = useLocale() as "fr" | "en";
  const [currentImage, setCurrentImage] = useState(0);
  const [prevImage, setPrevImage] = useState(-1);

  const nextImage = useCallback(() => {
    setCurrentImage((prev) => {
      setPrevImage(prev);
      return (prev + 1) % HERO_IMAGES.length;
    });
  }, []);

  const goToImage = (index: number) => {
    setPrevImage(currentImage);
    setCurrentImage(index);
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 7000);
    return () => clearInterval(interval);
  }, [nextImage]);

  const testimonials = [
    { name: t("t1_name"), text: t("t1_text") },
    { name: t("t2_name"), text: t("t2_text") },
    { name: t("t3_name"), text: t("t3_text") },
  ];

  return (
    <>
      {/* Hero Section with animated slideshow */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {HERO_IMAGES.map((src, index) => {
          const isActive = index === currentImage;
          const isLeaving = index === prevImage;

          return (
            <div
              key={src}
              className="absolute inset-0"
              style={{
                zIndex: isActive ? 10 : isLeaving ? 5 : 0,
                transform: isActive
                  ? "translateX(0)"
                  : isLeaving
                  ? "translateX(-30%)"
                  : "translateX(100%)",
                opacity: isActive ? 1 : isLeaving ? 0 : 0,
                transition: isActive || isLeaving
                  ? "transform 2.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 2.5s cubic-bezier(0.16, 1, 0.3, 1)"
                  : "none",
              }}
            >
              <Image
                src={src}
                alt={`La Triangle ${index + 1}`}
                fill
                className={`object-cover ${isActive ? "animate-ken-burns" : ""}`}
                priority={index === 0}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="inline-block bg-secondary/90 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Goma, Nord-Kivu, RDC
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6 drop-shadow-lg">
            {t("hero_title")}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 drop-shadow">
            {t("hero_subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-dark text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {t("book_now")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 border border-white/30"
            >
              {locale === "fr" ? "Voir la galerie" : "View Gallery"}
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-24 left-0 right-0 z-20 flex justify-center gap-2">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`transition-all duration-500 rounded-full ${
                index === currentImage
                  ? "w-8 h-2.5 bg-secondary"
                  : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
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

      {/* Quick Info Bar */}
      <section className="bg-cream border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                  {locale === "fr" ? "Horaires" : "Hours"}
                </p>
                <p className="text-sm font-semibold text-dark">8h - 20h</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                  {locale === "fr" ? "Adresse" : "Location"}
                </p>
                <p className="text-sm font-semibold text-dark">Goma, Nord-Kivu</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                  {locale === "fr" ? "Appelez-nous" : "Call us"}
                </p>
                <p className="text-sm font-semibold text-dark">+243 994 292 782</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - with images */}
      <section className="section-padding">
        <div className="text-center mb-14">
          <p className="text-secondary font-semibold text-sm uppercase tracking-wider mb-2">
            {locale === "fr" ? "Ce que nous offrons" : "What we offer"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
            {t("our_services")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t("services_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map(({ icon: Icon, color, bgColor, key, image }) => (
            <Link
              key={key}
              href="/services"
              className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border border-gray-100"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={image}
                  alt={serviceLabels[key]?.[locale] || ""}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className={`absolute top-3 left-3 ${bgColor} p-2 rounded-xl shadow-sm`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-dark text-base mb-1.5">
                  {serviceLabels[key]?.[locale]}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">
                  {locale === "fr" ? serviceLabels[key]?.descFr : serviceLabels[key]?.descEn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">
                    {locale === "fr"
                      ? serviceCards.find((s) => s.key === key)?.priceFr
                      : serviceCards.find((s) => s.key === key)?.priceEn}
                  </span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform duration-200">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-outline inline-flex items-center gap-2">
            {locale === "fr" ? "Tous nos services" : "All our services"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-secondary font-semibold text-sm uppercase tracking-wider mb-2">
              {locale === "fr" ? "Découvrez nos espaces" : "Discover our spaces"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark">
              {locale === "fr" ? "En images" : "In Pictures"}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "/images/enfants/enfants-2.jpeg",
              "/images/espace-photo/photo-2.jpeg",
              "/images/detente/detente-3.jpeg",
              "/images/espace-photo/photo-4.jpeg",
            ].map((src, i) => (
              <Link
                key={i}
                href="/gallery"
                className="group relative aspect-square rounded-2xl overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/gallery" className="text-primary font-semibold hover:underline inline-flex items-center gap-1.5">
              {locale === "fr" ? "Voir toute la galerie" : "View full gallery"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-primary-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-secondary font-semibold text-sm uppercase tracking-wider mb-2">
              {locale === "fr" ? "Témoignages" : "Testimonials"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              {t("testimonials")}
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              {t("testimonials_subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/15 transition-colors duration-300"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 text-secondary fill-secondary"
                    />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-white/20 mb-3" />
                <p className="text-white/90 mb-6 leading-relaxed text-base">{item.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-secondary to-secondary-dark flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {item.name.charAt(0)}
                  </div>
                  <p className="text-white font-semibold">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <Image
          src="/images/espace-photo/photo-3.jpeg"
          alt="La Triangle"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/80" />
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            {locale === "fr"
              ? "Prêt à vivre l'expérience La Triangle ?"
              : "Ready for the La Triangle experience?"}
          </h2>
          <p className="text-white/80 text-lg mb-8">
            {locale === "fr"
              ? "Réservez votre créneau maintenant et profitez de nos espaces uniques."
              : "Book your slot now and enjoy our unique spaces."}
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {t("book_now")}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <div className="text-center mb-10">
          <p className="text-secondary font-semibold text-sm uppercase tracking-wider mb-2">
            {locale === "fr" ? "Venez nous voir" : "Come visit us"}
          </p>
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
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1993.76!2d29.228!3d-1.680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s!2s86F4%2BJV7%20Goma!5e0!3m2!1sfr!2scd!4v1700000000000"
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
