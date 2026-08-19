import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MdxContent } from "@/components/mdx/mdx-content";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import {
  getArticleBySlug,
  getArticleSlugs,
} from "@/lib/content/articles";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();

  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article introuvable | Deayus Engineering",
    };
  }

  return {
    title: `${article.metadata.title} | Deayus Engineering`,
    description: article.metadata.description,
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { metadata, content } = article;

  const formattedDate = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(metadata.publishedAt));

  return (
    <Section className="pt-28">
      <Container>
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="text-cyan-300">
              {metadata.category}
            </span>

            <span className="text-zinc-700">•</span>

            <time
              dateTime={metadata.publishedAt}
              className="text-zinc-400"
            >
              {formattedDate}
            </time>

            <span className="text-zinc-700">•</span>

            <span className="text-zinc-400">
              {metadata.readingTime}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            {metadata.title}
          </h1>

          <p className="mt-6 text-xl leading-8 text-zinc-400">
            {metadata.description}
          </p>

          <div className="mt-12">
            <MdxContent source={content} />
          </div>
        </article>
      </Container>
    </Section>
  );
}