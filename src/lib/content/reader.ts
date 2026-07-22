import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

export type RawContentFile = {
  slug: string;
  metadata: Record<string, unknown>;
  content: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

function getContentDirectory(collection: string) {
  return path.join(CONTENT_ROOT, collection);
}

export async function getContentSlugs(
  collection: string,
): Promise<string[]> {
  const directory = getContentDirectory(collection);

  try {
    const files = await fs.readdir(directory);

    return files
      .filter((filename) => filename.endsWith(".mdx"))
      .map((filename) => filename.replace(/\.mdx$/, ""));
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }
}

export async function readContentFile(
  collection: string,
  slug: string,
): Promise<RawContentFile | null> {
  const safeSlug = path.basename(slug);
  const filePath = path.join(
    getContentDirectory(collection),
    `${safeSlug}.mdx`,
  );

  try {
    const source = await fs.readFile(filePath, "utf8");
    const parsed = matter(source);

    return {
      slug: safeSlug,
      metadata: parsed.data,
      content: parsed.content,
    };
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return null;
    }

    throw error;
  }
}