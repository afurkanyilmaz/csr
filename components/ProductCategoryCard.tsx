import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";

export default function ProductCategoryCard({ category }: { category: ProductCategory }) {
  return (
    <Link
      href={`/urunler/${category.slug}`}
      className="group glass-panel flex flex-col justify-between p-6 transition-colors hover:border-titanium/40"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-faint">
          {String(category.heroSpecs[0]?.value ?? "")}
        </p>
        <h3 className="mt-3 font-display text-lg font-semibold text-fg">
          {category.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{category.oneLiner}</p>
      </div>
      <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-titanium">
        Ürünleri görüntüle
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}
