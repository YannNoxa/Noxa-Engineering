import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/shared/project-card";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/lib/content/projects";
import { Reveal } from "@/components/shared/reveal";

export default async function HomePage() {
  const projects = await getFeaturedProjects();

  return (
    <>
      <Section className="pt-28 md:pt-36">
        <Container>
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">
              Deayus Engineering
            </p>

            <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Concevoir des systèmes logiciels robustes et évolutifs.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
              Applications fullstack, architectures backend et solutions
              professionnelles construites avec une approche orientée produit,
              sécurité et maintenabilité.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/projects">
                  Découvrir les projets
                  <ArrowRight />
                </Link>
              </Button>

              <Button variant="outline" asChild>
                <Link href="/about">À propos</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-300">
              Systèmes sélectionnés
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-white">
              Projets d’ingénierie
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map(({ metadata }) => (
              <Reveal key={metadata.slug}>
                <ProjectCard
                  title={metadata.title}
                  category={metadata.category}
                  description={metadata.description}
                  href={`/projects/${metadata.slug}`}
                  technologies={metadata.stack}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}