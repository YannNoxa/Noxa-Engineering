import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { notFound } from "next/navigation";
import { ProjectOverview } from "@/components/projects/project-overview";
import { siteConfig } from "@/config/site";

import { MdxContent } from "@/components/mdx/mdx-content";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { TechBadge } from "@/components/shared/tech-badge";
import { Button } from "@/components/ui/button";
import {
    getProjectBySlug,
    getProjectSlugs,
} from "@/lib/content/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};



export async function generateStaticParams() {
    const slugs = await getProjectSlugs();

    return slugs.map((slug) => ({
        slug,
    }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projet introuvable",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = project.metadata.title;
  const description = project.metadata.description;
  const url = `/projects/${project.metadata.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "article",
      locale: "fr_FR",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${title} — Étude de cas`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function ProjectPage({
    params,
}: ProjectPageProps) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const { metadata, content } = project;

    return (
        <>
            <Section className="pt-28">
                <Container>
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                            <span className="text-cyan-300">
                                {metadata.category}
                            </span>

                            <span className="text-zinc-700">•</span>

                            <span className="text-zinc-400">
                                {metadata.status}
                            </span>
                        </div>

                        <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
                            {metadata.title}
                        </h1>

                        <p className="mt-7 max-w-3xl text-lg leading-8 text-zinc-400">
                            {metadata.description}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-2">
                            {metadata.stack.map((technology) => (
                                <TechBadge
                                    key={technology}
                                    label={technology}
                                />
                            ))}
                        </div>

                        <div className="mt-9 flex flex-wrap gap-4">
                            {metadata.repository ? (
                                <Button variant="outline" asChild>
                                    <Link
                                        href={metadata.repository}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaGithub />
                                        Code source
                                    </Link>
                                </Button>
                            ) : null}

                            {metadata.website ? (
                                <Button asChild>
                                    <Link
                                        href={metadata.website}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <ExternalLink />
                                        Voir le projet
                                    </Link>
                                </Button>
                            ) : null}
                        </div>
                    </div>
                </Container>
            </Section>

            <Section className="pt-0">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
                        <article className="min-w-0">
                            <MdxContent source={content} />
                        </article>

                        <div className="lg:sticky lg:top-24 lg:self-start">
                            <ProjectOverview
                                role={metadata.role}
                                duration={metadata.duration}
                                context={metadata.context}
                                status={metadata.status}
                                stack={metadata.stack}
                            />
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}