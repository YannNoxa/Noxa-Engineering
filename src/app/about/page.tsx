import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez mon parcours, mes compétences techniques et ma manière de concevoir des applications web full-stack.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  {
    title: "Architecture claire",
    description:
      "Séparer les responsabilités et construire des fondations compréhensibles.",
  },
  {
    title: "Sécurité intégrée",
    description:
      "Considérer l’authentification et les autorisations dès la conception.",
  },
  {
    title: "Évolution maîtrisée",
    description:
      "Construire des systèmes capables d’accueillir de nouvelles fonctionnalités.",
  },
];

export default function AboutPage() {
  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            À propos
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Une approche professionnelle de l’ingénierie logicielle.
          </h1>

          <p className="mt-7 text-lg leading-8 text-zinc-400">
            Deayus Engineering est une vitrine dédiée à la conception
            d’applications web, backend et mobiles. Elle présente les systèmes
            développés, les choix d’architecture et les méthodes utilisées pour
            construire des logiciels robustes et maintenables.
          </p>

          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Les projets sont conçus et développés par Yann Massoro, développeur
            fullstack spécialisé dans les environnements JavaScript,
            TypeScript, Java et Spring Boot.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h2 className="text-lg font-semibold">{principle.title}</h2>
              <p className="mt-3 leading-7 text-zinc-400">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}