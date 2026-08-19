import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export default function ArticleNotFound() {
  return (
    <Section className="pt-28">
      <Container>
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Erreur 404
          </p>

          <h1 className="mt-4 text-4xl font-semibold">Article introuvable.</h1>

          <p className="mt-5 text-zinc-400">
            L’article demandé n’existe pas ou n’est plus disponible.
          </p>

          <Button asChild className="mt-8">
            <Link href="/projects">Retour aux articles</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}