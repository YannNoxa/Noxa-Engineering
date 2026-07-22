import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { ProjectCard } from "@/components/shared/project-card";
import { Section } from "@/components/shared/section";
import { getAllProjects } from "@/lib/content/projects";


export const metadata: Metadata = {
  title: "Projets",
  description:
    "Découvrez mes projets full-stack réalisés avec Next.js, Angular, Spring Boot, TypeScript, PostgreSQL et Docker.",
  alternates: {
    canonical: "/projects",
  },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Projets
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Systèmes et applications.
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Une sélection de plateformes conçues autour de problématiques
            d’architecture, de sécurité et d’expérience utilisateur.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map(({ metadata }) => (
            <ProjectCard
              key={metadata.slug}
              title={metadata.title}
              category={metadata.category}
              description={metadata.description}
              href={`/projects/${metadata.slug}`}
              technologies={metadata.stack}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}