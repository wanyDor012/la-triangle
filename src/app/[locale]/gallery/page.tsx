"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { X, ZoomIn } from "lucide-react";

type Category = "all" | "events" | "kids" | "fitness" | "nature";

interface GalleryItem {
  id: number;
  category: Category;
  caption: string;
  color: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, category: "events", caption: "Wedding photo shoot", color: "bg-rose-200" },
  { id: 2, category: "kids", caption: "Kids play area", color: "bg-sky-200" },
  { id: 3, category: "fitness", caption: "Outdoor fitness session", color: "bg-violet-200" },
  { id: 4, category: "nature", caption: "Green garden view", color: "bg-emerald-200" },
  { id: 5, category: "events", caption: "Birthday celebration", color: "bg-amber-200" },
  { id: 6, category: "kids", caption: "Children having fun", color: "bg-pink-200" },
  { id: 7, category: "fitness", caption: "Group training", color: "bg-purple-200" },
  { id: 8, category: "nature", caption: "Sunset at La Triangle", color: "bg-orange-200" },
  { id: 9, category: "events", caption: "Corporate event", color: "bg-teal-200" },
  { id: 10, category: "kids", caption: "Playground fun", color: "bg-cyan-200" },
  { id: 11, category: "nature", caption: "Tropical plants", color: "bg-lime-200" },
  { id: 12, category: "fitness", caption: "Yoga outdoors", color: "bg-indigo-200" },
];

const filterKeys: { key: Category; label: string }[] = [
  { key: "all", label: "all" },
  { key: "events", label: "events" },
  { key: "kids", label: "kids" },
  { key: "fitness", label: "fitness" },
  { key: "nature", label: "nature" },
];

export default function GalleryPage() {
  const t = useTranslations("gallery");
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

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

      {/* Filter Tabs */}
      <section className="section-padding">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filterKeys.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === key
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {t(label)}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        {filteredItems.length === 0 ? (
          <p className="text-center text-gray-500 py-12">{t("no_images")}</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                {/* Placeholder colored div */}
                <div
                  className={`${item.color} w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                >
                  <span className="text-gray-600/50 font-display text-4xl font-bold">
                    LT
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute -top-12 right-0 text-white hover:text-secondary transition-colors"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Larger placeholder */}
            <div
              className={`${lightboxItem.color} w-full aspect-video rounded-2xl flex items-center justify-center`}
            >
              <div className="text-center">
                <span className="text-gray-600/40 font-display text-8xl font-bold block">
                  LT
                </span>
                <p className="text-gray-600/60 text-sm mt-2">
                  Image placeholder
                </p>
              </div>
            </div>

            <div className="bg-white rounded-b-2xl px-6 py-4 -mt-2">
              <p className="text-dark font-semibold">{lightboxItem.caption}</p>
              <p className="text-gray-500 text-sm capitalize">
                {lightboxItem.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
