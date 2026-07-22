import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";


export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez-moi pour échanger autour d’un projet, d’une opportunité ou d’un besoin en développement web.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Section className="pt-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Contact
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Échangeons autour d’un projet.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Une question concernant un système, une architecture ou une
              collaboration professionnelle peut être transmise depuis ce
              formulaire.
            </p>
          </div>

          <form className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <div className="space-y-2">
              <Label htmlFor="name">Nom</Label>
              <Input
                id="name"
                name="name"
                placeholder="Votre nom"
                autoComplete="name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Adresse e-mail</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="nom@exemple.com"
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Sujet</Label>
              <Input
                id="subject"
                name="subject"
                placeholder="Objet du message"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Décrivez votre demande..."
                rows={7}
              />
            </div>

            <Button type="button" className="w-full">
              Envoyer le message
            </Button>
          </form>
        </div>
      </Container>
    </Section>
  );
}