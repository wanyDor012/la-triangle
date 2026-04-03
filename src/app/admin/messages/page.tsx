"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, MailOpen } from "lucide-react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const fetchMessages = () => {
    setLoading(true);
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data) => {
        const list = data.messages || [];
        setMessages(Array.isArray(list) ? list : []);
      })
      .catch(() => setMessages([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markAsRead = async (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.read) {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg.id, read: true }),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m))
      );
    }
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-900">
          Messages
        </h1>
        {unreadCount > 0 && (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            {unreadCount} non lu{unreadCount > 1 ? "s" : ""}
          </span>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Message List */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : messages.length > 0 ? (
            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
              {messages.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => markAsRead(msg)}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                    selected?.id === msg.id ? "bg-primary/5" : ""
                  } ${!msg.read ? "bg-blue-50/50" : ""}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {msg.read ? (
                      <MailOpen className="w-4 h-4 text-gray-400 shrink-0" />
                    ) : (
                      <Mail className="w-4 h-4 text-primary shrink-0" />
                    )}
                    <span
                      className={`text-sm truncate ${
                        msg.read ? "text-gray-600" : "text-gray-900 font-semibold"
                      }`}
                    >
                      {msg.name}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate pl-6">
                    {msg.message}
                  </p>
                  <p className="text-xs text-gray-400 pl-6 mt-1">
                    {new Date(msg.createdAt).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Mail className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Aucun message</p>
            </div>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          {selected ? (
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {selected.name}
                  </h2>
                  <p className="text-sm text-gray-500">{selected.email}</p>
                  {selected.phone && (
                    <p className="text-sm text-gray-500">{selected.phone}</p>
                  )}
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(selected.createdAt).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {selected.message}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
              Selectionnez un message pour le lire
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
