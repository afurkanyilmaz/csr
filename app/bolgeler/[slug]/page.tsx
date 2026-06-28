import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTABlock from "@/components/CTABlock";
import Reveal from "@/components/Reveal";
import { locationPages } from "@/data/products";
import { locationContent } from "@/content/location-content";
import { JsonLd, cityServiceSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return locationPages.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = locationPages.find((l) => l.slug === slug);
  if (!loc) return {};
  return {
    title: { absolute: loc.metaTitle },
    description: loc.metaDescription,
    alternates: { canonical: `${siteConfig.url}/bolgeler/${loc.slug}` },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: `${siteConfig.url}/bolgeler/${loc.slug}`,
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = locationPages.find((l) => l.slug === slug);
  const content = locationContent[slug];
  if (!loc || !content) return notFound();

  return (
    <>
      <JsonLd data={cityServiceSchema(loc.city, loc.metaDescription)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Bölgeler", url: `${siteConfig.url}/bolgeler` },
          { name: loc.city, url: `${siteConfig.url}/bolgeler/${loc.slug}` },
        ])}
      />

      <section className="border-b hairline">
        <div className="container-page py-8">
          <Breadcrumbs
            items={[
              { name: "Ana Sayfa", href: "/" },
              { name: "Bölgeler", href: "/bolgeler" },
              { name: loc.city, href: `/bolgeler/${loc.slug}` },
            ]}
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-titanium">
            {content.hasLocalOffice ? "Merkez Ofis" : "Hizmet Bölgesi · Kargo ile Tedarik"}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
            {loc.city} Dental Ürün Tedariki
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
          <article className="max-w-2xl">
            {content.intro.map((p, i) => (
              <p key={i} className="mb-5 text-base leading-relaxed text-fg-muted">
                {p}
              </p>
            ))}
            {content.sections.map((section) => (
              <div key={section.h2} className="mb-10">
                <h2 className="font-display text-xl font-semibold text-fg md:text-2xl">
                  {section.h2}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 text-base leading-relaxed text-fg-muted">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div className="mt-12">
              <h2 className="font-display text-xl font-semibold text-fg md:text-2xl">
                Sık Sorulan Sorular
              </h2>
              <div className="mt-4">
                <FAQAccordion items={content.faq} />
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            {content.hasLocalOffice ? (
              <div className="glass-panel overflow-hidden">
                <iframe
                  title="CSR Dental ofis konumu"
                  src="https://www.google.com/maps?q=İçerenköy,+Ataşehir,+İstanbul&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-fg">Merkez Ofis</p>
                  <p className="mt-1 text-sm text-fg-muted">{siteConfig.address.full}</p>
                </div>
              </div>
            ) : (
              <div className="glass-panel p-5">
                <p className="text-sm font-medium text-fg">Tedarik Modeli</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {loc.city}&apos;de fiziksel bir ofisimiz bulunmuyor; merkez ofisimiz
                  İstanbul&apos;dan kargo ile düzenli sevkiyat yapıyoruz.
                </p>
              </div>
            )}
            <div className="glass-panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-faint">
                İletişim
              </p>
              <p className="mt-3 text-sm text-fg-muted">{siteConfig.contact.phoneDisplay}</p>
              <p className="text-sm text-fg-muted">{siteConfig.contact.email}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page pb-20">
        <CTABlock
          heading={`${loc.city} için fiyat teklifi alın`}
          whatsappMessage={`Merhaba, ${loc.city} için dental ürün tedariki hakkında bilgi almak istiyorum.`}
        />
      </section>
    </>
  );
}
