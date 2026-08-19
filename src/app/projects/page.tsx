import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getAllProjects } from "@/lib/content/projects";
import { ProjectFilters } from "@/components/projects/project-filters";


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

  const projectItems = projects.map(({ metadata }) => ({
    slug: metadata.slug,
    title: metadata.title,
    description: metadata.description,
    category: metadata.category,
    stack: metadata.stack,
  }));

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

        <div className="mt-14">
          <ProjectFilters projects={projectItems} />
        </div>
      </Container>
    </Section>
  );
}