"use client";

import { useTranslations } from "next-intl";
import {
  BookOpen,
  Target,
  CheckCircle2,
  Clock,
  MapPin,
  TreePine,
  Shield,
  Dumbbell,
  Camera,
  Coffee,
} from "lucide-react";

const uniqueIcons: Record<string, React.ElementType> = {
  green: TreePine,
  safe: Shield,
  coach: Dumbbell,
  events: Camera,
  snacks: Coffee,
};

const uniqueColors: Record<string, string> = {
  green: "text-green-600 bg-green-50",
  safe: "text-blue-600 bg-blue-50",
  coach: "text-purple-600 bg-purple-50",
  events: "text-pink-600 bg-pink-50",
  snacks: "text-amber-600 bg-amber-50",
};

export default function AboutPage() {
  const t = useTranslations("about");

  const uniqueKeys = ["green", "safe", "coach", "events", "snacks"];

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

      {/* Our Story */}
      <section className="section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold text-dark">
                {t("story_title")}
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              {t("story_text")}
            </p>
          </div>

          {/* Placeholder for story image */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl h-72 lg:h-96 flex items-center justify-center">
            <div className="text-center">
              <TreePine className="h-16 w-16 text-primary/30 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Photo coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-accent">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center bg-primary/10 p-4 rounded-full mb-6">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-display font-bold text-dark mb-6">
              {t("mission_title")}
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {t("mission_text")}
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Unique */}
      <section className="section-padding">
        <h2 className="text-3xl font-display font-bold text-dark text-center mb-10">
          {t("unique_title")}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {uniqueKeys.map((key) => {
            const Icon = uniqueIcons[key];
            const colorClass = uniqueColors[key];
            return (
              <div
                key={key}
                className="flex items-start gap-4 bg-white p-5 rounded-xl shadow-sm border border-gray-100"
              >
                <div className={`p-2.5 rounded-lg shrink-0 ${colorClass}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-dark font-medium text-sm leading-relaxed">
                    {t(`unique_items.${key}`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Opening Hours & Location */}
      <section className="bg-primary-dark">
        <div className="section-padding">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Hours */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-7 w-7 text-secondary" />
                <h3 className="text-2xl font-display font-bold text-white">
                  {t("hours_title")}
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/80">{t("hours_weekday")}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-white/80">{t("hours_weekend")}</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-7 w-7 text-secondary" />
                <h3 className="text-2xl font-display font-bold text-white">
                  {t("location_title")}
                </h3>
              </div>
              <p className="text-white/80 text-lg mb-6">
                {t("location_text")}
              </p>
              <div className="rounded-xl overflow-hidden">
                <iframe
                  title="La Triangle Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63800.27!2d29.2!3d-1.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19ddb692a17f097d%3A0x68c1ce1c5e44b4e2!2sGoma!5e0!3m2!1sfr!2scd!4v1700000000000"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
