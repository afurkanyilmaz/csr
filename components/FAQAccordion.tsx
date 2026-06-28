"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { JsonLd, faqSchema } from "@/lib/schema";

export type FAQItem = { question: string; answer: string };

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <JsonLd data={faqSchema(items)} />
      <div className="divide-y hairline">
        {items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.question}>
              <button
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className="font-medium text-fg">{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-fg-faint transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <p className="pb-5 text-sm leading-relaxed text-fg-muted">{item.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
