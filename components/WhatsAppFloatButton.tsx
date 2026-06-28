"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site-config";

export default function WhatsAppFloatButton({
  message = "Merhaba, dental ürün tedariki hakkında bilgi almak istiyorum.",
}: {
  message?: string;
}) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden yazın"
      className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.55)] transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </a>
  );
}
