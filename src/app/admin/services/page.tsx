"use client";

import { useEffect, useState } from "react";
import {
  Loader2,
  Pencil,
  ToggleLeft,
  ToggleRight,
  X,
  Save,
} from "lucide-react";

interface Service {
  id: string;
  nameFr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionEn: string;
  pricePerHour: number;
  category: string;
  image: string | null;
  isActive: boolean;
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Service>>({});
  const [saving, setSaving] = useState(false);

  const fetchServices = () => {
    setLoading(true);
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        const list = data.services || data;
        setServices(Array.isArray(list) ? list : []);
      })
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const toggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch("/api/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentActive }),
      });
      if (res.ok) {
        setServices((prev) =>
          prev.map((s) =>
            s.id === id ? { ...s, isActive: !currentActive } : s
          )
        );
      }
    } catch {
      // silently fail
    }
  };

  const startEdit = (service: Service) => {
    setEditingId(service.id);
    setEditData({
      nameFr: service.nameFr,
      nameEn: service.nameEn,
      pricePerHour: service.pricePerHour,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const saveEdit = async () => {
    if (!editingId) return;
    setSaving(true);
    try {
      const res = await fetch("/api/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...editData }),
      });
      if (res.ok) {
        fetchServices();
        cancelEdit();
      }
    } finally {
      setSaving(false);
    }
  };

  const categoryLabel = (cat: string) => {
    const labels: Record<string, string> = {
      leisure: "Loisirs",
      sport: "Sport",
      event: "Evenement",
      relaxation: "Detente",
    };
    return labels[cat] || cat;
  };

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-gray-900 mb-6">
        Services
      </h1>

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
                  <th className="px-4 py-3 font-medium">Nom (FR)</th>
                  <th className="px-4 py-3 font-medium">Nom (EN)</th>
                  <th className="px-4 py-3 font-medium">Prix/heure</th>
                  <th className="px-4 py-3 font-medium">Categorie</th>
                  <th className="px-4 py-3 font-medium">Actif</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.length > 0 ? (
                  services.map((service) => (
                    <tr
                      key={service.id}
                      className="border-b border-gray-50 hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {editingId === service.id ? (
                          <input
                            type="text"
                            value={editData.nameFr || ""}
                            onChange={(e) =>
                              setEditData({ ...editData, nameFr: e.target.value })
                            }
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        ) : (
                          service.nameFr
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {editingId === service.id ? (
                          <input
                            type="text"
                            value={editData.nameEn || ""}
                            onChange={(e) =>
                              setEditData({ ...editData, nameEn: e.target.value })
                            }
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        ) : (
                          service.nameEn
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                        {editingId === service.id ? (
                          <input
                            type="number"
                            value={editData.pricePerHour || 0}
                            onChange={(e) =>
                              setEditData({
                                ...editData,
                                pricePerHour: parseFloat(e.target.value),
                              })
                            }
                            className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        ) : (
                          `${service.pricePerHour.toLocaleString()} FCFA`
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {categoryLabel(service.category)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() =>
                            toggleActive(service.id, service.isActive)
                          }
                          className="text-gray-600 hover:text-gray-900"
                        >
                          {service.isActive ? (
                            <ToggleRight className="w-6 h-6 text-green-500" />
                          ) : (
                            <ToggleLeft className="w-6 h-6 text-gray-400" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        {editingId === service.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={saveEdit}
                              disabled={saving}
                              className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors disabled:opacity-50"
                              title="Enregistrer"
                            >
                              {saving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Save className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                              title="Annuler"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(service)}
                            className="p-1.5 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                            title="Modifier"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-sm text-gray-400"
                    >
                      Aucun service trouve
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
