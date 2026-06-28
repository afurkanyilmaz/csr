import Link from "next/link";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { buildTelLink, buildWhatsAppLink, siteConfig } from "@/lib/site-config";

export default function CTABlock({
  heading = "Bu ürün grubu için fiyat teklifi alın",
  description = "Klinik ihtiyacınızı belirtin, ekibimiz aynı gün dönüş yapsın.",
  whatsappMessage,
}: {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}) {
  return (
    <div className="spec-card relative overflow-hidden p-8 md:p-10">
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-30" />
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h3 className="font-display text-2xl font-semibold text-fg">{heading}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
            {description}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/teklif-al"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-titanium px-5 py-3 text-sm font-medium text-bg hover:bg-titanium-soft"
          >
            <FileText size={16} />
            Teklif Al
          </Link>
          <a
            href={buildWhatsAppLink(whatsappMessage ?? "Merhaba, fiyat teklifi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-medium text-white"
          >
            <MessageCircle size={16} fill="white" strokeWidth={0} />
            WhatsApp
          </a>
          <a
            href={buildTelLink()}
            className="inline-flex items-center justify-center gap-2 rounded-full border hairline px-5 py-3 text-sm font-medium text-fg"
          >
            <Phone size={16} />
            {siteConfig.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
