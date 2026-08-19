import Link from "next/link";

import { Container } from "@/components/layout/container"; 
import { Section } from "@/components/layout/section"; 
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section className="flex min-h-[70vh] items-center">
      <Container>
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            404
          </p>

          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">
            Page introuvable.
          </h1>

          <p className="mt-6 leading-7 text-zinc-400">
            La page que vous recherchez n’existe pas ou a été déplacée.
          </p>

          <Button asChild className="mt-8">
            <Link href="/">Retour à l’accueil</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}