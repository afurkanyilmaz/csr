import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fg-faint">
      {items.map((item, i) => (
        <span key={item.href} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={12} />}
          {i === items.length - 1 ? (
            <span className="text-fg-muted">{item.name}</span>
          ) : (
            <Link href={item.href} className="hover:text-fg-muted">
              {item.name}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
