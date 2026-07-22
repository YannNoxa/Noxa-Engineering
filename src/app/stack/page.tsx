import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { TechBadge } from "@/components/shared/tech-badge";


export const metadata: Metadata = {
  title: "Stack technique",
  description:
    "Les technologies frontend, backend, bases de données et outils utilisés pour concevoir mes applications.",
  alternates: {
    canonical: "/stack",
  },
};

const stackGroups = [
  {
    title: "Frontend",
    description: "Interfaces web modernes, accessibles et responsives.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
    ],
  },
  {
    title: "Backend",
    description: "API, logique métier et architectures sécurisées.",
    technologies: [
      "Node.js",
      "Express",
      "NestJS",
      "Java",
      "Spring Boot",
      "Python",
      "Django",
    ],
  },
  {
    title: "Mobile",
    description: "Applications mobiles multiplateformes.",
    technologies: ["React Native", "Flutter"],
  },
  {
    title: "Données et infrastructure",
    description: "Persistance, conteneurisation et outils d’authentification.",
    technologies: [
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "TypeORM",
      "Docker",
      "Keycloak",
      "Git",
    ],
  },
];

export default function StackPage() {
  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Technologies
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Une stack adaptée à chaque système.
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Les technologies sont sélectionnées selon les besoins du produit,
            son architecture et ses contraintes d’évolution.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {stackGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
            >
              <h2 className="text-xl font-semibold">{group.title}</h2>

              <p className="mt-3 leading-7 text-zinc-400">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <TechBadge key={technology} label={technology} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}