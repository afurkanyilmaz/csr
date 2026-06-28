import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/content/blog-content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description: "Dental sektöründen güncel bilgiler, materyal rehberleri ve klinik içeriği.",
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description: "Dental sektöründen güncel bilgiler, materyal rehberleri ve klinik içeriği.",
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Ana Sayfa", href: "/" }, { name: "Blog", href: "/blog" }]} />
      <div className="mt-6">
        <SectionHeading eyebrow="Blog" title="Dental sektöründen güncel içerikler" />
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {blogPosts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.04}>
            <Link href={`/blog/${post.slug}`} className="glass-panel group flex h-full flex-col p-6">
              <p className="flex items-center gap-1.5 font-mono text-xs text-fg-faint">
                <Clock size={12} />
                {post.readingMinutes} dk okuma
              </p>
              <h2 className="mt-3 font-display text-lg font-semibold text-fg">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{post.excerpt}</p>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-titanium">
                Devamını oku
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
