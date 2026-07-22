import Link from "next/link";
import { ArrowUpRight } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TechBadge } from "@/components/shared/tech-badge";

type ProjectCardProps = {
    title: string;
    description: string;
    href: string;
    category: string;
    technologies: string[];
};

export function ProjectCard({
    title,
    description,
    href,
    category,
    technologies,
}: ProjectCardProps) {
    return (
        <Link href={href} className="group block">
            <Card className="h-full border-white/10 bg-white/[0.03] transition duration-300 hover:border-indigo-400/40 hover:bg-white/[0.06] hover:shadow-[0_0_40px_rgba(99,102,241,0.12)]">
                <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm text-cyan-300">{category}</span>
                        <ArrowUpRight className="size-4 text-zinc-500 transition group:hover:text-indigo-300"/>
                    </div>

                    <CardTitle className="text-xl text-white">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="mb-6 text-sm leading-6 text-zinc-400">
                        {description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {technologies.map((tech) => (
                            <TechBadge key={tech} label={tech}/>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}