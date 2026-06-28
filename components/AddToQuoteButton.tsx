"use client";

import { useState } from "react";
import { CheckCircle2, FilePlus2 } from "lucide-react";
import { useQuoteCart } from "@/contexts/QuoteCartContext";

export default function AddToQuoteButton({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const { addItem } = useQuoteCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(slug, name);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full border border-titanium/40 bg-titanium/10 px-5 py-2.5 text-sm font-medium text-titanium transition-colors hover:bg-titanium/20"
    >
      {added ? <CheckCircle2 size={16} /> : <FilePlus2 size={16} />}
      {added ? "Teklif listesine eklendi" : "Teklif listesine ekle"}
    </button>
  );
}
