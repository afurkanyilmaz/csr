import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import SpecCard from "@/components/SpecCard";
import SectionHeading from "@/components/SectionHeading";
import ProductCategoryCard from "@/components/ProductCategoryCard";
import TrustBadges from "@/components/TrustBadges";
import CTABlock from "@/components/CTABlock";
import { productCategories, locationPages } from "@/data/products";
import { siteConfig, buildWhatsAppLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b hairline">
        <div className="absolute inset-0 -z-10 blueprint-grid opacity-30" />
        <div className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-titanium">
              {siteConfig.foundedYear}&apos;den beri B2B dental tedarik
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-fg md:text-5xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-fg-muted md:text-lg">
              İmplant sistemleri, kemik greft materyalleri, abutment ve dijital
              intraoral tarayıcılarda kliniklere orijinal ürün, hızlı sevkiyat ve
              klinik destek. Tek tedarikçi, tüm dijital iş akışı.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/teklif-al"
                className="inline-flex items-center gap-2 rounded-full bg-titanium px-6 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-titanium-soft"
              >
                Fiyat Teklifi Al
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={buildWhatsAppLink("Merhaba, dental ürün tedariki hakkında bilgi almak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border hairline px-6 py-3.5 text-sm font-semibold text-fg"
              >
                <MessageCircle size={16} />
                WhatsApp&apos;tan Sor
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-fg-faint">
              <span>Yetkili distribütör:</span>
              {siteConfig.brandsDistributed.map((b) => (
                <span key={b} className="font-mono text-fg-muted">
                  {b}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SpecCard
              title="İmplant Sistemi — Standart Hat"
              subtitle="Klinik tedarik için tipik konfigürasyon"
              specs={[
                { label: "Yüzey işlemi", value: "SLA / RBM" },
                { label: "Çap aralığı", value: "3.3–6.0 mm" },
                { label: "Uzunluk aralığı", value: "8–16 mm" },
                { label: "Bağlantı", value: "İç hex / konik" },
                { label: "Sevkiyat", value: "İstanbul: aynı gün" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Ürün Grupları"
            title="Klinik iş akışınızın her aşaması için tedarik"
            description="Cerrahi öncesinden restorasyona kadar, tek noktadan tedarik ve teknik destek."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 0.05}>
              <ProductCategoryCard category={cat} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="border-y hairline bg-bg-elevated py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Neden CSR Dental"
              title="2005'ten beri kliniklerin tedarik partneri"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <TrustBadges />
          </Reveal>
        </div>
      </section>

      {/* LOCATIONS TEASER */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Bölgesel Tedarik"
            title="Türkiye genelinde hızlı sevkiyat"
            description="Merkez ofisimiz İstanbul/Ataşehir'de; Türkiye'nin her bölgesindeki kliniklere kargo ile 1-2 gün içinde sevkiyat yapıyoruz."
          />
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {locationPages.map((loc) => (
            <Link
              key={loc.slug}
              href={`/bolgeler/${loc.slug}`}
              className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-fg-muted hover:border-titanium/40 hover:text-fg"
            >
              {loc.city} Tedarik
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-24">
        <Reveal>
          <CTABlock
            heading="Klinik ihtiyacınızı bugün netleştirelim"
            description="Ürün listesini birlikte çıkaralım, aynı gün fiyat teklifi alın."
          />
        </Reveal>
      </section>
    </>
  );
}
