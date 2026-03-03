"use client";

import { useEffect, useState } from "react";
import { Loader2, Filter } from "lucide-react";

interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: string;
  provider: string | null;
  transactionRef: string | null;
  status: string;
  flutterwaveRef: string | null;
  createdAt: string;
  booking: {
    id: string;
    customerName: string;
  };
}

const STATUS_OPTIONS = [
  { value: "all", label: "Tous" },
  { value: "pending", label: "En attente" },
  { value: "completed", label: "Complete" },
  { value: "failed", label: "Echoue" },
];

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchPayments = (status: string) => {
    setLoading(true);
    const query = status !== "all" ? `?status=${status}` : "";
    fetch(`/api/payments${query}`)
      .then((res) => res.json())
      .then((data) => setPayments(Array.isArray(data) ? data : []))
      .catch(() => setPayments([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPayments(filter);
  }, [filter]);

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
    };
    const labels: Record<string, string> = {
      pending: "En attente",
      completed: "Complete",
      failed: "Echoue",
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

  const methodLabel = (method: string) => {
    const labels: Record<string, string> = {
      mobile_money: "Mobile Money",
      card: "Carte bancaire",
      cash: "Especes",
    };
    return labels[method] || method;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-900">
          Paiements
        </h1>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 font-medium">Reference</th>
                  <th className="px-4 py-3 font-medium">Reservation</th>
                  <th className="px-4 py-3 font-medium">Montant</th>
                  <th className="px-4 py-3 font-medium">Methode</th>
                  <th className="px-4 py-3 font-medium">Fournisseur</th>
                  <th className="px-4 py-3 font-medium">Statut</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.length > 0 ? (
                  payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-b border-gray-50 hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-sm text-gray-500 font-mono">
                        {payment.transactionRef || payment.id.slice(-8)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">
                          {payment.booking?.customerName}
                        </div>
                        <div className="text-xs text-gray-500 font-mono">
                          {payment.bookingId.slice(-8)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                        {payment.amount.toLocaleString()} FCFA
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {methodLabel(payment.method)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {payment.provider || "-"}
                      </td>
                      <td className="px-4 py-3">
                        {statusBadge(payment.status)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {new Date(payment.createdAt).toLocaleDateString(
                          "fr-FR",
                          {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-sm text-gray-400"
                    >
                      Aucun paiement trouve
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
