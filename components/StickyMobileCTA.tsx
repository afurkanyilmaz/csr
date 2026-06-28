"use client";

import { Phone, MessageCircle } from "lucide-react";
import { buildTelLink, buildWhatsAppLink } from "@/lib/site-config";

export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t hairline bg-bg-elevated/95 backdrop-blur-md md:hidden">
      <a
        href={buildTelLink()}
        className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium text-fg"
      >
        <Phone size={16} />
        Ara
      </a>
      <div className="w-px bg-border-hairline" />
      <a
        href={buildWhatsAppLink("Merhaba, fiyat teklifi almak istiyorum.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-whatsapp py-3 text-sm font-medium text-white"
      >
        <MessageCircle size={16} fill="white" strokeWidth={0} />
        WhatsApp
      </a>
    </div>
  );
}
