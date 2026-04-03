"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

type Category = "all" | "events" | "kids" | "nature" | "photo";

interface GalleryItem {
  id: number;
  category: Category;
  caption: string;
  src: string;
  type: "image" | "video";
}

const galleryItems: GalleryItem[] = [
  // Kids (3 photos)
  { id: 1, category: "kids", caption: "Aire de jeux enfants", src: "/images/enfants/enfants-1.jpeg", type: "image" },
  { id: 2, category: "kids", caption: "Enfants qui s'amusent", src: "/images/enfants/enfants-2.jpeg", type: "image" },
  { id: 3, category: "kids", caption: "Jeux en plein air", src: "/images/enfants/enfants-3.jpeg", type: "image" },
  // Photo space (6 photos)
  { id: 4, category: "photo", caption: "Espace photo aménagé", src: "/images/espace-photo/photo-1.jpeg", type: "image" },
  { id: 5, category: "photo", caption: "Décor photo naturel", src: "/images/espace-photo/photo-2.jpeg", type: "image" },
  { id: 6, category: "photo", caption: "Shooting photo", src: "/images/espace-photo/photo-3.jpeg", type: "image" },
  { id: 7, category: "photo", caption: "Espace photo extérieur", src: "/images/espace-photo/photo-4.jpeg", type: "image" },
  { id: 8, category: "photo", caption: "Espace photo créatif", src: "/images/espace-photo/photo-5.jpeg", type: "image" },
  { id: 9, category: "photo", caption: "Studio en plein air", src: "/images/espace-photo/photo-6.jpeg", type: "image" },
  // Nature / Détente (5 photos)
  { id: 10, category: "nature", caption: "Espace vert", src: "/images/detente/detente-1.jpeg", type: "image" },
  { id: 11, category: "nature", caption: "Jardin verdoyant", src: "/images/detente/detente-2.jpeg", type: "image" },
  { id: 12, category: "nature", caption: "Coin détente", src: "/images/detente/detente-3.jpeg", type: "image" },
  { id: 13, category: "nature", caption: "Nature paisible", src: "/images/detente/detente-4.jpeg", type: "image" },
  { id: 14, category: "nature", caption: "Vue sur le jardin", src: "/images/detente/detente-5.jpeg", type: "image" },
  // Events (2 videos + 2 photos)
  { id: 15, category: "events", caption: "Événement à La Triangle", src: "/images/evenement/event-1.mp4", type: "video" },
  { id: 16, category: "events", caption: "Célébration en plein air", src: "/images/evenement/event-2.mp4", type: "video" },
  { id: 17, category: "events", caption: "Fête privée", src: "/images/evenement/event-3.jpeg", type: "image" },
  { id: 18, category: "events", caption: "Réception événementielle", src: "/images/evenement/event-4.jpeg", type: "image" },
];

const filterKeys: { key: Category; label: string }[] = [
  { key: "all", label: "all" },
  { key: "events", label: "events" },
  { key: "kids", label: "kids" },
  { key: "nature", label: "nature" },
  { key: "photo", label: "photo" },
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
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    muted
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}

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

            {lightboxItem.type === "video" ? (
              <video
                src={lightboxItem.src}
                controls
                autoPlay
                className="w-full rounded-2xl"
              />
            ) : (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.caption}
                  fill
                  className="object-cover"
                />
              </div>
            )}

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
