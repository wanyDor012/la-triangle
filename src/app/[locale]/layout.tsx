import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../globals.css";

export const metadata = {
  title: {
    default: "La Triangle - Detente & Loisirs a Goma",
    template: "%s | La Triangle",
  },
  description:
    "Votre espace de detente et loisirs en plein air a Goma, RDC. Aire de jeux, espace photo, detente et plus.",
  keywords: [
    "La Triangle",
    "Goma",
    "loisirs",
    "detente",
    "aire de jeux",
    "espace photo",
    "RDC",
    "Congo",
    "evenements",
  ],
  openGraph: {
    title: "La Triangle - Detente & Loisirs a Goma",
    description:
      "Votre espace de detente et loisirs en plein air a Goma, RDC.",
    url: "https://latriangle.com",
    siteName: "La Triangle",
    locale: "fr_CD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Triangle - Detente & Loisirs a Goma",
    description:
      "Votre espace de detente et loisirs en plein air a Goma, RDC.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col bg-cream">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
