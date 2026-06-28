import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SpecCard from "@/components/SpecCard";
import AddToQuoteButton from "@/components/AddToQuoteButton";
import FAQAccordion from "@/components/FAQAccordion";
import CTABlock from "@/components/CTABlock";
import Reveal from "@/components/Reveal";
import { productCategories, getCategoryBySlug } from "@/data/products";
import { productContent } from "@/content/product-content";
import { JsonLd, productCatalogSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return productCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: { absolute: category.metaTitle },
    description: category.metaDescription,
    alternates: { canonical: `${siteConfig.url}/urunler/${category.slug}` },
    openGraph: {
      title: category.metaTitle,
      description: category.metaDescription,
      url: `${siteConfig.url}/urunler/${category.slug}`,
    },
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const content = productContent[slug];
  if (!category || !content) return notFound();

  const otherCategories = productCategories.filter((c) => c.slug !== category.slug);

  return (
    <>
      <JsonLd
        data={productCatalogSchema(
          category.name,
          category.metaDescription,
          `${siteConfig.url}/urunler/${category.slug}`
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Ürünler", url: `${siteConfig.url}/urunler` },
          { name: category.name, url: `${siteConfig.url}/urunler/${category.slug}` },
        ])}
      />

      <section className="border-b hairline">
        <div className="container-page py-8">
          <Breadcrumbs
            items={[
              { name: "Ana Sayfa", href: "/" },
              { name: "Ürünler", href: "/urunler" },
              { name: category.shortName, href: `/urunler/${category.slug}` },
            ]}
          />
        </div>
      </section>

      <section className="relative overflow-hidden border-b hairline">
        <div className="absolute inset-0 -z-10 blueprint-grid opacity-25" />
        <div className="container-page grid gap-10 py-14 md:grid-cols-2 md:items-start md:py-20">
          <Reveal>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
              {category.oneLiner}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <AddToQuoteButton slug={category.slug} name={category.name} />
              <Link
                href="/teklif-al"
                className="inline-flex items-center gap-2 rounded-full bg-titanium px-5 py-2.5 text-sm font-medium text-bg hover:bg-titanium-soft"
              >
                Teklif Al
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SpecCard title={category.name} specs={category.heroSpecs} />
          </Reveal>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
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

            <div className="mt-14">
              <h2 className="font-display text-xl font-semibold text-fg md:text-2xl">
                Sık Sorulan Sorular
              </h2>
              <div className="mt-4">
                <FAQAccordion items={content.faq} />
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="glass-panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-faint">
                Diğer Ürün Grupları
              </p>
              <ul className="mt-3 space-y-2">
                {otherCategories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/urunler/${c.slug}`}
                      className="text-sm text-fg-muted hover:text-titanium"
                    >
                      {c.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-faint">
                Distribütörü Olduğumuz Markalar
              </p>
              <ul className="mt-3 space-y-1.5">
                {siteConfig.brandsDistributed.map((b) => (
                  <li key={b} className="font-mono text-sm text-fg-muted">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page pb-20">
        <CTABlock
          heading={`${category.shortName} için fiyat teklifi alın`}
          whatsappMessage={`Merhaba, ${category.name} için fiyat teklifi almak istiyorum.`}
        />
      </section>
    </>
  );
}
