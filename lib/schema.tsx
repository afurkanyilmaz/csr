import { siteConfig } from "./site-config";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    foundingDate: String(siteConfig.foundedYear),
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.district,
      addressCountry: siteConfig.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.contact.phoneE164,
        email: siteConfig.contact.email,
        areaServed: "TR",
        availableLanguage: ["tr"],
      },
    ],
    areaServed: siteConfig.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
  };
}

/**
 * Şehir bazlı sayfalar için Service şeması (areaServed ile).
 * Bilinçli tercih: her şehir için ayrı bir LocalBusiness + sahte adres
 * OLUŞTURMUYORUZ — gerçekte tek merkez ofis (İstanbul/Ataşehir) var.
 * Bunun yerine tek Organization'a bağlı, o şehri "areaServed" olarak
 * işaretleyen bir Service şeması kullanıyoruz. Bu, Google'ın sahte/duplike
 * yerel işletme kayıtlarına yönelik spam politikalarına çarpmadan
 * şehir bazlı SEO içeriği yapmamızı sağlıyor.
 */
export function cityServiceSchema(city: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Dental ürün tedariki ve distribütörlüğü",
    name: `${siteConfig.name} – ${city} Dental Ürün Tedariki`,
    description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
  };
}

export function productCatalogSchema(
  categoryName: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: categoryName,
    description,
    url,
    brand: siteConfig.brandsDistributed.map((b) => ({
      "@type": "Brand",
      name: b,
    })),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
