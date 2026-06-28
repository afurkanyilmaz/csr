import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { locationPages } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Bölgesel Tedarik",
  description: "CSR Dental'in Türkiye genelinde sevkiyat yaptığı bölgeler.",
  alternates: { canonical: `${siteConfig.url}/bolgeler` },
  openGraph: {
    title: `Bölgesel Tedarik | ${siteConfig.name}`,
    description: "CSR Dental'in Türkiye genelinde sevkiyat yaptığı bölgeler.",
    url: `${siteConfig.url}/bolgeler`,
  },
};

export default function LocationsIndexPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "Bölgeler", href: "/bolgeler" }]} />
      <div className="mt-6">
        <SectionHeading
          eyebrow="Bölgesel Tedarik"
          title="Hangi şehirde olursanız olun, sevkiyat sağlıyoruz"
          description="Merkez ofisimiz İstanbul/Ataşehir'de. Diğer bölgelerde kargo ile 1-2 iş günü içinde teslimat yapıyoruz."
        />
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locationPages.map((loc) => (
          <Link
            key={loc.slug}
            href={`/bolgeler/${loc.slug}`}
            className="glass-panel group flex items-center justify-between p-5 hover:border-titanium/40"
          >
            <span className="font-display text-lg font-semibold text-fg">{loc.city}</span>
            <ArrowUpRight
              size={18}
              className="text-fg-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-titanium"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
