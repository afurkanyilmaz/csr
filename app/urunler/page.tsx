import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import ProductCategoryCard from "@/components/ProductCategoryCard";
import Reveal from "@/components/Reveal";
import { productCategories } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Dental Ürün Kataloğu",
  description:
    "Klinikler için implant sistemleri, kemik greft materyalleri, abutment, intraoral tarayıcı ve dental ekipman tedariki.",
  alternates: { canonical: `${siteConfig.url}/urunler` },
  openGraph: {
    title: `Dental Ürün Kataloğu | ${siteConfig.name}`,
    description:
      "Klinikler için implant sistemleri, kemik greft materyalleri, abutment, intraoral tarayıcı ve dental ekipman tedariki.",
    url: `${siteConfig.url}/urunler`,
  },
};

export default function ProductsIndexPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "Ürünler", href: "/urunler" }]} />
      <div className="mt-6">
        <SectionHeading
          eyebrow="Ürün Kataloğu"
          title="Klinik tedariki için ürün grupları"
          description="Her kategori sayfasında teknik özellikler, kullanım senaryoları ve sık sorulan sorular yer alıyor."
        />
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {productCategories.map((cat, i) => (
          <Reveal key={cat.slug} delay={i * 0.04}>
            <ProductCategoryCard category={cat} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
