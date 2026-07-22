import "server-only";

import { cache } from "react";

import type {
  Project,
  ProjectMetadata,
} from "@/types/content";

import {
  getContentSlugs,
  readContentFile,
} from "@/lib/content/reader";
import { projectMetadataSchema } from "@/lib/content/schemas";

const PROJECTS_COLLECTION = "projects";

export const getProjectBySlug = cache(
  async (slug: string): Promise<Project | null> => {
    const file = await readContentFile(PROJECTS_COLLECTION, slug);

    if (!file) {
      return null;
    }

    const parsedMetadata = projectMetadataSchema.safeParse(
      file.metadata,
    );

    if (!parsedMetadata.success) {
      throw new Error(
        [
          `Métadonnées invalides dans content/projects/${slug}.mdx`,
          parsedMetadata.error.message,
        ].join("\n"),
      );
    }

    const metadata: ProjectMetadata = {
      slug: file.slug,
      ...parsedMetadata.data,
    };
    

    return {
      metadata,
      content: file.content,
    };
  },
);

export async function getAllProjects(): Promise<Project[]> {
  const slugs = await getContentSlugs(PROJECTS_COLLECTION);

  const projects = await Promise.all(
    slugs.map((slug) => getProjectBySlug(slug)),
  );

  return projects
    .filter((project): project is Project => project !== null)
    .sort((a, b) => {
      if (a.metadata.order !== b.metadata.order) {
        return a.metadata.order - b.metadata.order;
      }

      return (
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime()
      );
    });
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getAllProjects();

  return projects.filter((project) => project.metadata.featured);
}

export async function getProjectSlugs(): Promise<string[]> {
  return getContentSlugs(PROJECTS_COLLECTION);
}