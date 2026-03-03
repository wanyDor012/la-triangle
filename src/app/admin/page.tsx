"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  DollarSign,
  Clock,
  Wrench,
  Loader2,
} from "lucide-react";

interface BookingWithService {
  id: string;
  customerName: string;
  customerPhone: string;
  date: string;
  startTime: string;
  durationHours: number;
  totalPrice: number;
  status: string;
  paymentStatus: string;
  service: {
    nameFr: string;
  };
}

interface Stats {
  todayBookings: number;
  monthRevenue: number;
  pendingBookings: number;
  totalServices: number;
  recentBookings: BookingWithService[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(setStats)
      .catch(() => {
        // Use placeholder data if API fails
        setStats({
          todayBookings: 0,
          monthRevenue: 0,
          pendingBookings: 0,
          totalServices: 0,
          recentBookings: [],
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const cards = [
    {
      label: "Reservations aujourd'hui",
      value: stats?.todayBookings ?? 0,
      icon: CalendarDays,
      color: "bg-blue-500",
    },
    {
      label: "Revenus ce mois",
      value: `${(stats?.monthRevenue ?? 0).toLocaleString()} FCFA`,
      icon: DollarSign,
      color: "bg-green-500",
    },
    {
      label: "Reservations en attente",
      value: stats?.pendingBookings ?? 0,
      icon: Clock,
      color: "bg-yellow-500",
    },
    {
      label: "Services actifs",
      value: stats?.totalServices ?? 0,
      icon: Wrench,
      color: "bg-purple-500",
    },
  ];

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    const labels: Record<string, string> = {
      pending: "En attente",
      confirmed: "Confirme",
      cancelled: "Annule",
    };
    return (
      <span
        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
          map[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-gray-900 mb-6">
        Tableau de bord
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-sm text-gray-500 mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            Reservations recentes
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-3 font-medium">Client</th>
                <th className="px-6 py-3 font-medium">Service</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                stats.recentBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-50 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {booking.customerName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {booking.service?.nameFr}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(booking.date).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {booking.totalPrice.toLocaleString()} FCFA
                    </td>
                    <td className="px-6 py-4">{statusBadge(booking.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-sm text-gray-400"
                  >
                    Aucune reservation recente
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
