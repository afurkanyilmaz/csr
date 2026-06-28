"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type QuoteCartItem = {
  slug: string;
  name: string;
  quantity: number;
};

type QuoteCartContextValue = {
  items: QuoteCartItem[];
  addItem: (slug: string, name: string) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);
const STORAGE_KEY = "csr-dental-quote-cart";

export function QuoteCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteCartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // localStorage tarayıcıya özgüdür, SSR'da yok — bu yüzden ilk render boş
      // sepetle başlar (hydration mismatch olmaz) ve mount sonrası burada senkronize edilir.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // localStorage erişilemiyorsa (gizli sekme vb.) sessizce boş sepetle devam et
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // depolama dolu/erişilemez — sepet bu oturumda bellekte kalır
    }
  }, [items, hydrated]);

  function addItem(slug: string, name: string) {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) => (i.slug === slug ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { slug, name, quantity: 1 }];
    });
  }

  function removeItem(slug: string) {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }

  function updateQuantity(slug: string, quantity: number) {
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: Math.max(1, quantity) } : i))
    );
  }

  function clear() {
    setItems([]);
  }

  return (
    <QuoteCartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clear }}>
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) throw new Error("useQuoteCart, QuoteCartProvider içinde kullanılmalı");
  return ctx;
}
