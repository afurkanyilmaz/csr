import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Fiyat Teklifi Al",
  description: "Klinik ihtiyacınızı belirtin, CSR Dental ekibi aynı gün dönüş yapsın.",
  alternates: { canonical: `${siteConfig.url}/teklif-al` },
  openGraph: {
    title: `Fiyat Teklifi Al | ${siteConfig.name}`,
    description: "Klinik ihtiyacınızı belirtin, CSR Dental ekibi aynı gün dönüş yapsın.",
    url: `${siteConfig.url}/teklif-al`,
  },
};

export default function QuotePage() {
  return (
    <section className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "Teklif Al", href: "/teklif-al" }]} />
      <div className="mt-6">
        <SectionHeading
          eyebrow="Teklif Talebi"
          title="Klinik ihtiyacınız için fiyat teklifi alın"
          description="Ürün sayfalarından eklediğiniz kalemler aşağıda görünür. Form veya WhatsApp ile gönderebilirsiniz."
        />
      </div>
      <div className="mt-10">
        <QuoteForm />
      </div>
    </section>
  );
}
