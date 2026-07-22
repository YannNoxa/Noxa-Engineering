import "server-only";

import { cache } from "react";

import type {
  Article,
  ArticleMetadata,
} from "@/types/content";

import {
  getContentSlugs,
  readContentFile,
} from "@/lib/content/reader";
import { articleMetadataSchema } from "@/lib/content/schemas";

const ARTICLES_COLLECTION = "articles";

export const getArticleBySlug = cache(
  async (slug: string): Promise<Article | null> => {
    const file = await readContentFile(ARTICLES_COLLECTION, slug);

    if (!file) {
      return null;
    }

    const parsedMetadata = articleMetadataSchema.safeParse(
      file.metadata,
    );

    if (!parsedMetadata.success) {
      throw new Error(
        [
          `Métadonnées invalides dans content/articles/${slug}.mdx`,
          parsedMetadata.error.message,
        ].join("\n"),
      );
    }

    const metadata: ArticleMetadata = {
      slug: file.slug,
      ...parsedMetadata.data,
    };

    return {
      metadata,
      content: file.content,
    };
  },
);

export async function getAllArticles(): Promise<Article[]> {
  const slugs = await getContentSlugs(ARTICLES_COLLECTION);

  const articles = await Promise.all(
    slugs.map((slug) => getArticleBySlug(slug)),
  );

  return articles
    .filter((article): article is Article => article !== null)
    .filter((article) => article.metadata.published)
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() -
        new Date(a.metadata.publishedAt).getTime(),
    );
}

export async function getArticleSlugs(): Promise<string[]> {
  return getContentSlugs(ARTICLES_COLLECTION);
}