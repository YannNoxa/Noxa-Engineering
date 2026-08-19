import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getAllArticles } from "@/lib/content/articles";
import { cn, focusRing } from "@/lib/utils";


export const metadata: Metadata = {
  title: "Articles",
  description:
    "Articles consacrés au développement web, à l’architecture logicielle et aux technologies full-stack.",
  alternates: {
    canonical: "/articles",
  },
};

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Articles
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Notes d’ingénierie.
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Retours d’expérience, décisions d’architecture et réflexions
            techniques issues des projets Deayus.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {articles.map(({ metadata }) => (
            <Link
              key={metadata.slug}
              href={`/articles/${metadata.slug}`}
              className={cn(
                "group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-indigo-400/40 hover:bg-white/[0.06]",
                focusRing
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-cyan-300">
                  {metadata.category}
                </span>

                <ArrowUpRight className="size-4 text-zinc-500 transition group-hover:text-indigo-300" />
              </div>

              <h2 className="mt-5 text-2xl font-semibold">
                {metadata.title}
              </h2>

              <p className="mt-4 leading-7 text-zinc-400">
                {metadata.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-zinc-500">
                <time dateTime={metadata.publishedAt}>
                  {new Intl.DateTimeFormat("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(metadata.publishedAt))}
                </time>

                <span>•</span>
                <span>{metadata.readingTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}