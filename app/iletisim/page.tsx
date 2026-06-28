import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, buildTelLink, buildWhatsAppLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${siteConfig.name} ile telefon, WhatsApp veya e-posta üzerinden iletişime geçin.`,
  alternates: { canonical: `${siteConfig.url}/iletisim` },
  openGraph: {
    title: `İletişim | ${siteConfig.name}`,
    description: `${siteConfig.name} ile telefon, WhatsApp veya e-posta üzerinden iletişime geçin.`,
    url: `${siteConfig.url}/iletisim`,
  },
};

export default function ContactPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "İletişim", href: "/iletisim" }]} />
      <div className="mt-6">
        <SectionHeading eyebrow="İletişim" title="Bize ulaşın" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <a href={buildTelLink()} className="glass-panel flex items-center gap-4 p-5">
            <Phone size={20} className="text-titanium" />
            <div>
              <p className="text-sm font-medium text-fg">Telefon</p>
              <p className="text-sm text-fg-muted">{siteConfig.contact.phoneDisplay}</p>
            </div>
          </a>
          <a
            href={buildWhatsAppLink("Merhaba, bilgi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel flex items-center gap-4 p-5"
          >
            <MessageCircle size={20} className="text-whatsapp" />
            <div>
              <p className="text-sm font-medium text-fg">WhatsApp</p>
              <p className="text-sm text-fg-muted">{siteConfig.contact.whatsappDisplay}</p>
            </div>
          </a>
          <a href={`mailto:${siteConfig.contact.email}`} className="glass-panel flex items-center gap-4 p-5">
            <Mail size={20} className="text-titanium" />
            <div>
              <p className="text-sm font-medium text-fg">E-posta</p>
              <p className="text-sm text-fg-muted">{siteConfig.contact.email}</p>
            </div>
          </a>
          <div className="glass-panel flex items-center gap-4 p-5">
            <MapPin size={20} className="text-titanium" />
            <div>
              <p className="text-sm font-medium text-fg">Merkez Ofis</p>
              <p className="text-sm text-fg-muted">{siteConfig.address.full}</p>
            </div>
          </div>
        </div>

        <div className="glass-panel overflow-hidden">
          <iframe
            title="CSR Dental ofis konumu"
            src="https://www.google.com/maps?q=İçerenköy,+Ataşehir,+İstanbul&output=embed"
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
