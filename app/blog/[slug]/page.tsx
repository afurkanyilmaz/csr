import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTABlock from "@/components/CTABlock";
import { blogPosts, getPostBySlug } from "@/content/blog-content";
import { getCategoryBySlug } from "@/data/products";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return notFound();

  const relatedCategory = post.relatedCategorySlug
    ? getCategoryBySlug(post.relatedCategorySlug)
    : undefined;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
          { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
        ])}
      />

      <section className="border-b hairline">
        <div className="container-page py-8">
          <Breadcrumbs
            items={[
              { name: "Ana Sayfa", href: "/" },
              { name: "Blog", href: "/blog" },
              { name: post.title, href: `/blog/${post.slug}` },
            ]}
          />
        </div>
      </section>

      <article className="container-page max-w-2xl py-14 md:py-20">
        <p className="flex items-center gap-1.5 font-mono text-xs text-fg-faint">
          <Clock size={12} />
          {post.readingMinutes} dk okuma ·{" "}
          {new Date(post.publishedAt).toLocaleDateString("tr-TR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-fg-muted">{post.excerpt}</p>

        <div className="mt-10">
          {post.sections.map((section) => (
            <div key={section.h2} className="mb-9">
              <h2 className="font-display text-xl font-semibold text-fg">{section.h2}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base leading-relaxed text-fg-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold text-fg">Sık Sorulan Sorular</h2>
          <div className="mt-4">
            <FAQAccordion items={post.faq} />
          </div>
        </div>

        {relatedCategory && (
          <Link
            href={`/urunler/${relatedCategory.slug}`}
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-titanium"
          >
            İlgili ürün grubu: {relatedCategory.shortName}
            <ArrowUpRight size={14} />
          </Link>
        )}
      </article>

      <section className="container-page pb-20">
        <CTABlock />
      </section>
    </>
  );
}
