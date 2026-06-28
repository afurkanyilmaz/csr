"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { productCategories } from "@/data/products";
import { siteConfig, buildTelLink } from "@/lib/site-config";

const navLinks = [
  { href: "/urunler", label: "Ürünler" },
  { href: "/bolgeler", label: "Bölgeler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b hairline bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-fg">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-titanium/15 font-mono text-sm text-titanium">
            CR
          </span>
          CSR Dental
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <div key={link.href} className="group relative">
              <Link
                href={link.href}
                className="text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
              {link.href === "/urunler" && (
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="glass-panel w-64 p-2">
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/urunler/${cat.slug}`}
                        className="block rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-white/5 hover:text-fg"
                      >
                        {cat.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildTelLink()}
            className="flex items-center gap-2 text-sm text-fg-muted hover:text-fg"
          >
            <Phone size={15} />
            {siteConfig.contact.phoneDisplay}
          </a>
          <Link
            href="/teklif-al"
            className="rounded-full bg-titanium px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-titanium-soft"
          >
            Fiyat Teklifi Al
          </Link>
        </div>

        <button
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          className="text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t hairline bg-bg-elevated md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2.5 text-sm text-fg-muted hover:bg-white/5 hover:text-fg"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/teklif-al"
              className="mt-2 rounded-full bg-titanium px-4 py-2.5 text-center text-sm font-medium text-bg"
              onClick={() => setOpen(false)}
            >
              Fiyat Teklifi Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
