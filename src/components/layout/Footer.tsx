"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Triangle, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Triangle className="h-8 w-8 text-secondary" fill="#D4A373" />
              <span className="text-xl font-display font-bold text-white">
                La Triangle
              </span>
            </div>
            <p className="text-gray-400 text-sm">{t("description")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-secondary">{t("quick_links")}</h3>
            <ul className="space-y-2">
              {[
                { href: "/services", label: nav("services") },
                { href: "/gallery", label: nav("gallery") },
                { href: "/booking", label: nav("booking") },
                { href: "/about", label: nav("about") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-secondary">{t("contact_us")}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +243 XXX XXX XXX
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@latriangle.cd
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Goma, Nord-Kivu, RDC
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4 text-secondary">{t("follow_us")}</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} La Triangle. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
