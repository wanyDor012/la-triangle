"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Triangle, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Triangle className="h-8 w-8 text-secondary" fill="#D4A373" />
              <span className="text-xl font-display font-bold text-white">
                La Triangle
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{t("description")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">
              {t("quick_links")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/services", label: nav("services") },
                { href: "/gallery", label: nav("gallery") },
                { href: "/booking", label: nav("booking") },
                { href: "/about", label: nav("about") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-secondary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">
              {t("contact_us")}
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="tel:+243994292782" className="flex items-center gap-3 hover:text-secondary transition-colors">
                  <div className="bg-white/10 p-1.5 rounded-lg">
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                  +243 994 292 782
                </a>
              </li>
              <li>
                <a href="mailto:latriangle40@gmail.com" className="flex items-center gap-3 hover:text-secondary transition-colors">
                  <div className="bg-white/10 p-1.5 rounded-lg">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  latriangle40@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/10 p-1.5 rounded-lg">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                Goma, Nord-Kivu, RDC
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">
              {t("follow_us")}
            </h3>
            <div className="flex gap-3">
              {[
                { name: "Facebook", icon: "f" },
                { name: "Instagram", icon: "in" },
                { name: "TikTok", icon: "tt" },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 text-xs font-bold"
                  title={social.name}
                >
                  {social.icon.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} La Triangle. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
