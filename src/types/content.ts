export type ContentStatus =
  | "En développement"
  | "Terminé"
  | "Maintenance";

export type ProjectMetadata = {
  slug: string;
  title: string;
  description: string;
  category: string;
  status: ContentStatus;
  stack: string[];

  featured: boolean;
  order: number;

  publishedAt: string;
  updatedAt?: string;

  repository?: string;
  website?: string;
  image?: string;

  role?: string;
  duration?: string;
  context?: string;
};

export type ArticleMetadata = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  published: boolean;
  image?: string;
};

export type Project = {
  metadata: ProjectMetadata;
  content: string;
};

export type Article = {
  metadata: ArticleMetadata;
  content: string;
};