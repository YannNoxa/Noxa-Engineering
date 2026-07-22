import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

export default function ProjectNotFound() {
  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Erreur 404
          </p>

          <h1 className="mt-4 text-4xl font-semibold">Projet introuvable.</h1>

          <p className="mt-5 text-zinc-400">
            Le projet demandé n’existe pas ou n’est plus disponible.
          </p>

          <Button asChild className="mt-8">
            <Link href="/projects">Retour aux projets</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}