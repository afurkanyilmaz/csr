import type { MetadataRoute } from "next";
import { productCategories, locationPages } from "@/data/products";
import { blogPosts } from "@/content/blog-content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/urunler", "/bolgeler", "/hakkimizda", "/iletisim", "/blog", "/teklif-al"];

  const productRoutes = productCategories.map((c) => `/urunler/${c.slug}`);
  const locationRoutes = locationPages.map((l) => `/bolgeler/${l.slug}`);
  const blogRoutes = blogPosts.map((p) => `/blog/${p.slug}`);

  const all = [...staticRoutes, ...productRoutes, ...locationRoutes, ...blogRoutes];

  return all.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
