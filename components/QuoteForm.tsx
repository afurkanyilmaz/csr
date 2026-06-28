"use client";

import { useState } from "react";
import { Trash2, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { useQuoteCart } from "@/contexts/QuoteCartContext";
import { buildWhatsAppLink } from "@/lib/site-config";

export default function QuoteForm() {
  const { items, removeItem, updateQuantity, clear } = useQuoteCart();
  const [form, setForm] = useState({
    clinicName: "",
    contactName: "",
    phone: "",
    email: "",
    note: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const productSummary = items.length
    ? items.map((i) => `${i.name} (x${i.quantity})`).join(", ")
    : "Henüz ürün seçilmedi";

  function buildMessage() {
    return [
      "Merhaba, fiyat teklifi almak istiyorum.",
      `Klinik: ${form.clinicName || "-"}`,
      `İlgili kişi: ${form.contactName || "-"}`,
      `Telefon: ${form.phone || "-"}`,
      `Ürünler: ${productSummary}`,
      form.note ? `Not: ${form.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, products: items }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      clear();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="spec-card flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 size={36} className="text-titanium" />
        <h3 className="font-display text-xl font-semibold text-fg">Talebiniz alındı</h3>
        <p className="max-w-sm text-sm text-fg-muted">
          Ekibimiz en kısa sürede sizinle iletişime geçecek. Daha hızlı yanıt için
          WhatsApp&apos;tan da yazabilirsiniz.
        </p>
        <a
          href={buildWhatsAppLink(buildMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-medium text-white"
        >
          <MessageCircle size={16} fill="white" strokeWidth={0} />
          WhatsApp&apos;tan yaz
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={handleSubmit} className="spec-card space-y-4 p-6">
        <div>
          <label className="text-sm text-fg-muted" htmlFor="clinicName">
            Klinik / İşletme adı
          </label>
          <input
            id="clinicName"
            value={form.clinicName}
            onChange={(e) => setForm((f) => ({ ...f, clinicName: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border hairline bg-bg px-3.5 py-2.5 text-sm text-fg outline-none focus:border-titanium"
            placeholder="Örn. Yıldız Diş Polikliniği"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm text-fg-muted" htmlFor="contactName">
              Ad Soyad *
            </label>
            <input
              id="contactName"
              required
              value={form.contactName}
              onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border hairline bg-bg px-3.5 py-2.5 text-sm text-fg outline-none focus:border-titanium"
            />
          </div>
          <div>
            <label className="text-sm text-fg-muted" htmlFor="phone">
              Telefon *
            </label>
            <input
              id="phone"
              required
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border hairline bg-bg px-3.5 py-2.5 text-sm text-fg outline-none focus:border-titanium"
              placeholder="05XX XXX XX XX"
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-fg-muted" htmlFor="email">
            E-posta
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border hairline bg-bg px-3.5 py-2.5 text-sm text-fg outline-none focus:border-titanium"
          />
        </div>

        <div>
          <label className="text-sm text-fg-muted" htmlFor="note">
            Not (opsiyonel)
          </label>
          <textarea
            id="note"
            rows={3}
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border hairline bg-bg px-3.5 py-2.5 text-sm text-fg outline-none focus:border-titanium"
            placeholder="İhtiyacınız olan adet, marka tercihi vb."
          />
        </div>

        {status === "error" && (
          <p className="text-sm text-red-400">
            Bir şeyler ters gitti, lütfen tekrar deneyin veya doğrudan WhatsApp&apos;tan
            yazın.
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-titanium px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-titanium-soft disabled:opacity-60"
          >
            <Send size={16} />
            {status === "sending" ? "Gönderiliyor..." : "Teklif Talebi Gönder"}
          </button>
          <a
            href={buildWhatsAppLink(buildMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-medium text-white"
          >
            <MessageCircle size={16} fill="white" strokeWidth={0} />
            WhatsApp&apos;tan Gönder
          </a>
        </div>
      </form>

      <div className="glass-panel p-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-faint">
          Teklif Listesi
        </p>
        {items.length === 0 ? (
          <p className="mt-4 text-sm text-fg-muted">
            Henüz ürün eklemediniz. Ürün sayfalarından &quot;Teklif listesine ekle&quot;
            diyerek buraya ekleyebilirsiniz — veya doğrudan not kısmına ihtiyacınızı
            yazabilirsiniz.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li
                key={item.slug}
                className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-3"
              >
                <div>
                  <p className="text-sm font-medium text-fg">{item.name}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                      className="h-6 w-6 rounded border hairline text-fg-muted"
                    >
                      −
                    </button>
                    <span className="font-mono text-xs text-fg-muted">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                      className="h-6 w-6 rounded border hairline text-fg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Kaldır"
                  onClick={() => removeItem(item.slug)}
                  className="text-fg-faint hover:text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
