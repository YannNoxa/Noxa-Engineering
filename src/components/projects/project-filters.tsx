"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/shared/project-card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";


type ProjectItem = {
    slug: string;
    title: string;
    description: string;
    category: string;
    stack: string[];
};

type ProjectFiltersProps = {
    projects: ProjectItem[];
};

export function ProjectFilters({
    projects,
}: ProjectFiltersProps) {
    const [category, setCategory] = useState("Tous");
    const [stack, setStack] = useState("Toutes");

    const categories = [
        "Tous",
        ...new Set(projects.map((project) => project.category)),
    ];

    const technologies = [
        "Toutes",
        ...new Set(projects.flatMap((project) => project.stack)),
    ];

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesCategory =
                category === "Tous" ||
                project.category === category;

            const matchesStack =
                stack === "Toutes" ||
                project.stack.includes(stack);

            return matchesCategory && matchesStack;
        });
    }, [projects, category, stack]);

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row">
                <Select
                    value={category}
                    onValueChange={setCategory}
                >
                    <SelectTrigger className="w-full sm:w-[220px]">
                        <SelectValue placeholder="Catégorie" />
                    </SelectTrigger>

                    <SelectContent>
                        {categories.map((item) => (
                            <SelectItem key={item} value={item}>
                                {item}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={stack}
                    onValueChange={setStack}
                >
                    <SelectTrigger className="w-full sm:w-[220px]">
                        <SelectValue placeholder="Technologie" />
                    </SelectTrigger>

                    <SelectContent>
                        {technologies.map((technology) => (
                            <SelectItem
                                key={technology}
                                value={technology}
                            >
                                {technology}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {filteredProjects.length === 0 ? (
                <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                    <p className="text-zinc-400">
                        Aucun projet ne correspond à ces filtres.
                    </p>
                </div>
            ) : (
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.slug}
                            title={project.title}
                            description={project.description}
                            category={project.category}
                            technologies={project.stack}
                            href={`/projects/${project.slug}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}