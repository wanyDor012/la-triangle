"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Baby, Camera, TreePine, Armchair, CreditCard, Smartphone, Banknote } from "lucide-react";

interface Service {
  id: string;
  nameFr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionEn: string;
  pricePerHour: number;
  category: string;
  image?: string | null;
}

type PaymentMethod = "card" | "mpesa" | "airtel" | "orange" | "cash";

interface BookingForm {
  serviceId: string;
  date: string;
  startTime: string;
  durationHours: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  paymentMethod: PaymentMethod;
}

interface BookingResponse {
  booking: {
    id: string;
    totalPrice: number;
    status: string;
    service?: Service;
  };
}

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00",
];

const DURATION_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const PAYMENT_METHODS: { id: PaymentMethod; icon: React.ElementType; color: string; bgColor: string }[] = [
  { id: "card", icon: CreditCard, color: "text-blue-600", bgColor: "bg-blue-50" },
  { id: "mpesa", icon: Smartphone, color: "text-green-600", bgColor: "bg-green-50" },
  { id: "airtel", icon: Smartphone, color: "text-red-600", bgColor: "bg-red-50" },
  { id: "orange", icon: Smartphone, color: "text-orange-600", bgColor: "bg-orange-50" },
  { id: "cash", icon: Banknote, color: "text-emerald-600", bgColor: "bg-emerald-50" },
];

// Map service categories to images and icons (matching the services page)
const SERVICE_META: Record<string, { image: string; icon: React.ElementType; color: string; bgColor: string }> = {
  kids: {
    image: "/images/enfants/enfants-1.jpeg",
    icon: Baby,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
  },
  photo: {
    image: "/images/espace-photo/photo-1.jpeg",
    icon: Camera,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  relaxation: {
    image: "/images/detente/detente-1.jpeg",
    icon: TreePine,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  events: {
    image: "/images/detente/detente-2.jpeg",
    icon: Armchair,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
};

const FALLBACK_IMAGES = [
  "/images/enfants/enfants-2.jpeg",
  "/images/espace-photo/photo-2.jpeg",
  "/images/detente/detente-3.jpeg",
  "/images/detente/detente-4.jpeg",
];

function getServiceMeta(service: Service, index: number) {
  const cat = service.category?.toLowerCase() || "";
  if (SERVICE_META[cat]) return SERVICE_META[cat];

  const name = (service.nameEn + " " + service.nameFr).toLowerCase();
  if (name.includes("kid") || name.includes("enfant")) return SERVICE_META.kids;
  if (name.includes("photo")) return SERVICE_META.photo;
  if (name.includes("relax") || name.includes("détente") || name.includes("detente")) return SERVICE_META.relaxation;
  if (name.includes("event") || name.includes("événement") || name.includes("location")) return SERVICE_META.events;

  return {
    image: FALLBACK_IMAGES[index % FALLBACK_IMAGES.length],
    icon: TreePine,
    color: "text-green-600",
    bgColor: "bg-green-50",
  };
}

export default function BookingPage() {
  const t = useTranslations("booking");

  const [step, setStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [bookingResult, setBookingResult] = useState<BookingResponse | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);

  const [form, setForm] = useState<BookingForm>({
    serviceId: "",
    date: "",
    startTime: "",
    durationHours: 1,
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    paymentMethod: "card",
  });

  const getLocale = useCallback(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      return path.startsWith("/en") ? "en" : "fr";
    }
    return "fr";
  }, []);

  const locale = getLocale();

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        setServices(data.services || []);
      } catch {
        setServices([]);
      } finally {
        setLoadingServices(false);
      }
    }
    fetchServices();
  }, []);

  const selectedService = services.find((s) => s.id === form.serviceId);
  const totalPrice = selectedService
    ? selectedService.pricePerHour * form.durationHours
    : 0;

  const getServiceName = (service: Service) =>
    locale === "en" ? service.nameEn : service.nameFr;

  const getServiceDescription = (service: Service) =>
    locale === "en" ? service.descriptionEn : service.descriptionFr;

  function updateForm(updates: Partial<BookingForm>) {
    setForm((prev) => ({ ...prev, ...updates }));
    setError("");
  }

  function canProceed(): boolean {
    switch (step) {
      case 1:
        return !!form.serviceId;
      case 2:
        return !!form.date && !!form.startTime && form.durationHours >= 1;
      case 3:
        return !!form.customerName.trim() && !!form.customerPhone.trim();
      case 4:
        return !!form.paymentMethod;
      default:
        return true;
    }
  }

  function nextStep() {
    if (canProceed() && step < 5) {
      setStep(step + 1);
    }
  }

  function prevStep() {
    if (step > 1) {
      setStep(step - 1);
      setError("");
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError("");

    try {
      const bookingRes = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: form.serviceId,
          customerName: form.customerName,
          customerPhone: form.customerPhone,
          customerEmail: form.customerEmail || undefined,
          date: form.date,
          startTime: form.startTime,
          durationHours: form.durationHours,
        }),
      });

      if (!bookingRes.ok) {
        const errData = await bookingRes.json();
        throw new Error(errData.error || "Failed to create booking");
      }

      const bookingData: BookingResponse = await bookingRes.json();
      setBookingResult(bookingData);

      try {
        const paymentRes = await fetch("/api/payments/initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingId: bookingData.booking.id,
            paymentMethod: form.paymentMethod,
          }),
        });

        if (paymentRes.ok) {
          const paymentData = await paymentRes.json();
          if (paymentData.paymentUrl) {
            setPaymentUrl(paymentData.paymentUrl);
          }
        }
      } catch {
        console.error("Payment initiation failed");
      }

      setStep(6);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  const today = new Date().toISOString().split("T")[0];

  function renderProgressIndicator() {
    const steps = [
      { num: 1, label: t("stepService") },
      { num: 2, label: t("stepDateTime") },
      { num: 3, label: t("stepInfo") },
      { num: 4, label: t("stepPayment") },
      { num: 5, label: t("stepReview") },
    ];

    return (
      <div className="flex items-center justify-center mb-10">
        {steps.map((s, index) => (
          <div key={s.num} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step >= s.num
                    ? "bg-[#2D6A4F] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step > s.num ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  s.num
                )}
              </div>
              <span
                className={`mt-1 text-xs font-medium ${
                  step >= s.num ? "text-[#2D6A4F]" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-0.5 mx-2 mt-[-18px] ${
                  step > s.num ? "bg-[#2D6A4F]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  function renderStep1() {
    if (loadingServices) {
      return (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#2D6A4F]"></div>
        </div>
      );
    }

    return (
      <div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
          {t("selectService")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const meta = getServiceMeta(service, index);
            const Icon = meta.icon;
            const isSelected = form.serviceId === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => updateForm({ serviceId: service.id })}
                className={`text-left rounded-2xl border-2 transition-all hover:shadow-lg overflow-hidden ${
                  isSelected
                    ? "border-[#2D6A4F] shadow-lg ring-2 ring-[#2D6A4F]/20"
                    : "border-gray-200 hover:border-[#D4A373]"
                }`}
              >
                {/* Service Image */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={meta.image}
                    alt={getServiceName(service)}
                    fill
                    className="object-cover"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-[#2D6A4F]/20 flex items-center justify-center">
                      <div className="bg-white rounded-full p-2">
                        <svg className="w-6 h-6 text-[#2D6A4F]" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Service Info */}
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`${meta.bgColor} p-2.5 rounded-xl shrink-0`}>
                      <Icon className={`h-5 w-5 ${meta.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">
                        {getServiceName(service)}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">
                    {getServiceDescription(service)}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      {meta === SERVICE_META.relaxation ? (
                        <span className="text-base font-bold text-green-600">
                          {t("freeWithConsumption")}
                        </span>
                      ) : meta === SERVICE_META.events ? (
                        <span className="text-base font-bold text-amber-700">
                          {t("priceNegotiable")}
                        </span>
                      ) : (
                        <>
                          <span className="text-xl font-bold text-[#2D6A4F]">
                            ${service.pricePerHour}
                          </span>
                          <span className="text-xs text-gray-400 ml-1">/ {t("perHour")}</span>
                        </>
                      )}
                    </div>
                    {isSelected && (
                      <span className="text-sm font-semibold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1 rounded-full">
                        {t("selected")}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderStep2() {
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
          {t("chooseDateTime")}
        </h2>
        <div className="space-y-6 max-w-md">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("date")}
            </label>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => updateForm({ date: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("startTime")}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => updateForm({ startTime: time })}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    form.startTime === time
                      ? "bg-[#2D6A4F] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-[#D4A373]/20"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("duration")}
            </label>
            <select
              value={form.durationHours}
              onChange={(e) =>
                updateForm({ durationHours: parseInt(e.target.value, 10) })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] outline-none transition-colors bg-white"
            >
              {DURATION_OPTIONS.map((h) => (
                <option key={h} value={h}>
                  {h} {h === 1 ? t("hour") : t("hours")}
                </option>
              ))}
            </select>
          </div>

          {selectedService && (
            <div className="bg-[#D4A373]/10 p-4 rounded-lg">
              <div className="flex justify-between text-sm text-gray-600">
                <span>
                  {getServiceName(selectedService)} x {form.durationHours}{" "}
                  {form.durationHours === 1 ? t("hour") : t("hours")}
                </span>
                <span className="font-bold text-[#2D6A4F]">${totalPrice}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  function renderStep3() {
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
          {t("customerInfo")}
        </h2>
        <div className="space-y-5 max-w-md">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("name")} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.customerName}
              onChange={(e) => updateForm({ customerName: e.target.value })}
              placeholder={t("namePlaceholder")}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("phone")} <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.customerPhone}
              onChange={(e) => updateForm({ customerPhone: e.target.value })}
              placeholder={t("phonePlaceholder")}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("email")} <span className="text-gray-400">({t("optional")})</span>
            </label>
            <input
              type="email"
              value={form.customerEmail}
              onChange={(e) => updateForm({ customerEmail: e.target.value })}
              placeholder={t("emailPlaceholder")}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] outline-none transition-colors"
            />
          </div>
        </div>
      </div>
    );
  }

  function renderStep4() {
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
          {t("choosePayment")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
          {PAYMENT_METHODS.map((method) => {
            const Icon = method.icon;
            const isSelected = form.paymentMethod === method.id;

            return (
              <button
                key={method.id}
                type="button"
                onClick={() => updateForm({ paymentMethod: method.id })}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? "border-[#2D6A4F] shadow-md ring-2 ring-[#2D6A4F]/20"
                    : "border-gray-200 hover:border-[#D4A373]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`${method.bgColor} p-2.5 rounded-xl shrink-0`}>
                    <Icon className={`h-5 w-5 ${method.color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {t(`method${method.id.charAt(0).toUpperCase() + method.id.slice(1)}` as Parameters<typeof t>[0])}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {t(`method${method.id.charAt(0).toUpperCase() + method.id.slice(1)}Desc` as Parameters<typeof t>[0])}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <div className="mt-3 text-xs font-semibold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1 rounded-full inline-block">
                    {t("selected")}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {form.paymentMethod === "cash" && (
          <div className="mt-6 max-w-lg bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg text-sm">
            {t("cashNotice")}
          </div>
        )}

        {form.paymentMethod !== "cash" && (
          <div className="mt-6 max-w-lg bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg text-sm">
            {t("redirectNotice")}
          </div>
        )}
      </div>
    );
  }

  function renderStep5() {
    const paymentMethodKey = `method${form.paymentMethod.charAt(0).toUpperCase() + form.paymentMethod.slice(1)}` as Parameters<typeof t>[0];

    return (
      <div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
          {t("reviewBooking")}
        </h2>
        <div className="bg-white border-2 border-gray-100 rounded-xl p-6 max-w-md space-y-4">
          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("service")}</span>
            <span className="font-semibold text-gray-900 text-right">
              {selectedService ? getServiceName(selectedService) : "-"}
            </span>
          </div>

          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("date")}</span>
            <span className="font-semibold text-gray-900">
              {form.date
                ? new Date(form.date + "T00:00:00").toLocaleDateString(
                    locale === "en" ? "en-US" : "fr-FR",
                    { weekday: "long", year: "numeric", month: "long", day: "numeric" }
                  )
                : "-"}
            </span>
          </div>

          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("startTime")}</span>
            <span className="font-semibold text-gray-900">
              {form.startTime || "-"}
            </span>
          </div>

          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("duration")}</span>
            <span className="font-semibold text-gray-900">
              {form.durationHours} {form.durationHours === 1 ? t("hour") : t("hours")}
            </span>
          </div>

          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("name")}</span>
            <span className="font-semibold text-gray-900">
              {form.customerName}
            </span>
          </div>
          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("phone")}</span>
            <span className="font-semibold text-gray-900">
              {form.customerPhone}
            </span>
          </div>
          {form.customerEmail && (
            <div className="flex justify-between items-start pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">{t("email")}</span>
              <span className="font-semibold text-gray-900">
                {form.customerEmail}
              </span>
            </div>
          )}

          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">{t("paymentMethod")}</span>
            <span className="font-semibold text-gray-900">
              {t(paymentMethodKey)}
            </span>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-bold text-gray-900">
              {t("total")}
            </span>
            <span className="text-2xl font-bold text-[#2D6A4F]">
              ${totalPrice}
            </span>
          </div>
        </div>
      </div>
    );
  }

  function renderConfirmation() {
    return (
      <div className="text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-[#2D6A4F]"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-3">
          {t("bookingConfirmed")}
        </h2>
        <p className="text-gray-600 mb-6">{t("bookingConfirmedDesc")}</p>

        {bookingResult && (
          <div className="bg-white border-2 border-gray-100 rounded-xl p-5 mb-6">
            <p className="text-sm text-gray-500 mb-1">{t("bookingReference")}</p>
            <p className="font-mono font-bold text-lg text-[#2D6A4F]">
              {bookingResult.booking.id}
            </p>
            <p className="text-sm text-gray-500 mt-3">
              {t("total")}: <span className="font-bold text-gray-900">${bookingResult.booking.totalPrice}</span>
            </p>
            {form.paymentMethod === "cash" && (
              <p className="text-sm text-emerald-700 mt-2 font-medium">
                {t("paymentPending")}
              </p>
            )}
          </div>
        )}

        {paymentUrl && form.paymentMethod !== "cash" && (
          <a
            href={paymentUrl}
            className="inline-block bg-[#2D6A4F] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#245A40] transition-colors mb-4"
          >
            {t("payNow")}
          </a>
        )}

        <div>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setForm({
                serviceId: "",
                date: "",
                startTime: "",
                durationHours: 1,
                customerName: "",
                customerPhone: "",
                customerEmail: "",
                paymentMethod: "card",
              });
              setBookingResult(null);
              setPaymentUrl(null);
            }}
            className="text-[#2D6A4F] font-medium hover:underline mt-4"
          >
            {t("newBooking")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="section-padding min-h-screen bg-[#FFF8F0]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#2D6A4F] mb-2">
          {t("title")}
        </h1>
        <p className="text-center text-gray-600 mb-10">{t("subtitle")}</p>

        {step <= 5 && renderProgressIndicator()}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 max-w-md mx-auto">
            {error}
          </div>
        )}

        <div className="min-h-[400px]">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
          {step === 5 && renderStep5()}
          {step === 6 && renderConfirmation()}
        </div>

        {step <= 5 && (
          <div className="flex justify-between items-center mt-10 max-w-md">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 border-2 border-[#2D6A4F] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F]/5 transition-colors"
              >
                {t("previous")}
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={!canProceed()}
                className={`px-8 py-3 font-semibold rounded-lg transition-colors ${
                  canProceed()
                    ? "bg-[#2D6A4F] text-white hover:bg-[#245A40]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {t("next")}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-primary px-8 py-3 bg-[#D4A373] text-white font-bold rounded-lg hover:bg-[#C49363] transition-colors disabled:opacity-50"
              >
                {submitting
                  ? t("processing")
                  : form.paymentMethod === "cash"
                  ? t("confirmBooking")
                  : t("confirmAndPay")}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
