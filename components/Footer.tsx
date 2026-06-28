import Link from "next/link";
import { productCategories, locationPages } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-bg-elevated">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold text-fg">CSR Dental</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fg-muted">
            {siteConfig.foundedYear}&apos;den beri Türkiye&apos;deki diş hekimleri ve
            kliniklere implant sistemi, greft materyali, abutment ve dijital ekipman
            tedariki.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {siteConfig.brandsDistributed.map((b) => (
              <span
                key={b}
                className="rounded-md border hairline px-2.5 py-1 font-mono text-xs text-fg-faint"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-fg">Ürünler</p>
          <ul className="mt-3 space-y-2">
            {productCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/urunler/${cat.slug}`}
                  className="text-sm text-fg-muted hover:text-fg"
                >
                  {cat.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-fg">Bölgeler</p>
          <ul className="mt-3 space-y-2">
            {locationPages.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/bolgeler/${loc.slug}`}
                  className="text-sm text-fg-muted hover:text-fg"
                >
                  {loc.city} Tedarik
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-fg">İletişim</p>
          <ul className="mt-3 space-y-2 text-sm text-fg-muted">
            <li>{siteConfig.address.full}</li>
            <li>{siteConfig.contact.phoneDisplay}</li>
            <li>{siteConfig.contact.email}</li>
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t hairline py-6 text-xs text-fg-faint md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}. Tüm hakları
          saklıdır.
        </p>
        <p>Distribütörü olunan markalar ilgili marka sahiplerinin tescilli markalarıdır.</p>
      </div>
    </footer>
  );
}
