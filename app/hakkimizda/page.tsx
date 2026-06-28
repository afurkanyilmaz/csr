import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import TrustBadges from "@/components/TrustBadges";
import CTABlock from "@/components/CTABlock";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${siteConfig.name}, ${siteConfig.foundedYear} yılından beri Türkiye'deki diş hekimleri ve kliniklere implant sistemi, greft materyali, abutment ve dijital ekipman tedariki yapıyor.`,
  alternates: { canonical: `${siteConfig.url}/hakkimizda` },
  openGraph: {
    title: `Hakkımızda | ${siteConfig.name}`,
    description: `${siteConfig.name}, ${siteConfig.foundedYear} yılından beri Türkiye'deki diş hekimleri ve kliniklere implant sistemi, greft materyali, abutment ve dijital ekipman tedariki yapıyor.`,
    url: `${siteConfig.url}/hakkimizda`,
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="container-page py-12 md:py-16">
        <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "Hakkımızda", href: "/hakkimizda" }]} />
        <Reveal className="mt-6">
          <SectionHeading
            eyebrow="Hakkımızda"
            title={`${siteConfig.foundedYear}'den beri kliniklerin tedarik partneri`}
            description={siteConfig.description}
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-fg-muted">
          <p>
            CSR Dental, diş hekimleri ve kliniklerin implant sistemi, kemik greft
            materyali, abutment, dijital intraoral tarayıcı ve cerrahi ekipman
            ihtiyaçlarını tek noktadan karşılayan bir B2B tedarik şirketidir. Hastalarla
            doğrudan çalışmıyoruz; müşterimiz, tedavi sürecini yürüten klinik ve diş
            hekimleridir.
          </p>
          <p>
            OMNItech, Medigma, Inclusive ve Direct Implant markalarının yetkili
            distribütörü olarak orijinal ürün garantisi, hızlı sevkiyat ve klinik
            destek sunuyoruz. Dental Akademi kapsamında, distribütörü olduğumuz
            sistemlere yönelik cerrahi uygulama eğitimleri de veriyoruz.
          </p>
          <p>
            Merkez ofisimiz İstanbul, Ataşehir/İçerenköy&apos;de bulunuyor. İstanbul
            içindeki kliniklere aynı gün, Türkiye&apos;nin diğer bölgelerindeki
            kliniklere kargo ile 1-2 iş günü içinde sevkiyat sağlıyoruz.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <TrustBadges />
        </Reveal>
      </section>

      <section className="container-page pb-20">
        <CTABlock heading="Klinik ihtiyaçlarınızı görüşelim" />
      </section>
    </>
  );
}
