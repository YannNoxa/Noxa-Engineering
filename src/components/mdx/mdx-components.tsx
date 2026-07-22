import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { Callout } from "@/components/mdx/callout";
import { TechnicalDecision } from "@/components/mdx/technical-decision";
import { DataModel, DataModelEntity } from "@/components/mdx/data-model";

import { TechBadge } from "@/components/shared/tech-badge";
import { cn } from "@/lib/utils";

type HeadingProps = ComponentPropsWithoutRef<"h2">;
type ParagraphProps = ComponentPropsWithoutRef<"p">;
type AnchorProps = ComponentPropsWithoutRef<"a">;
type PreProps = ComponentPropsWithoutRef<"pre">;
type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

export const mdxComponents = {
  h2: ({ className, ...props }: HeadingProps) => (
    <h2
      className={cn(
        "mt-14 scroll-mt-24 text-3xl font-semibold tracking-tight text-white",
        className,
      )}
      {...props}
    />
  ),

  h3: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className={cn(
        "mt-10 scroll-mt-24 text-2xl font-semibold text-white",
        className,
      )}
      {...props}
    />
  ),

  p: ({ className, ...props }: ParagraphProps) => (
    <p
      className={cn(
        "mt-6 text-base leading-8 text-zinc-300 md:text-lg",
        className,
      )}
      {...props}
    />
  ),

  ul: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className={cn(
        "mt-6 list-disc space-y-3 pl-6 text-zinc-300 marker:text-indigo-400",
        className,
      )}
      {...props}
    />
  ),

  ol: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={cn(
        "mt-6 list-decimal space-y-3 pl-6 text-zinc-300 marker:text-indigo-400",
        className,
      )}
      {...props}
    />
  ),

  li: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"li">) => (
    <li
      className={cn("pl-2 leading-7", className)}
      {...props}
    />
  ),

  blockquote: ({
    className,
    ...props
  }: BlockquoteProps) => (
    <blockquote
      className={cn(
        "my-8 rounded-r-xl border-l-2 border-indigo-400 bg-indigo-400/5 px-6 py-4 text-zinc-300",
        className,
      )}
      {...props}
    />
  ),

  pre: ({ className, ...props }: PreProps) => (
    <pre
      className={cn(
        "my-8 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-5 text-sm",
        className,
      )}
      {...props}
    />
  ),

  code: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={cn(
        "rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-cyan-200",
        className,
      )}
      {...props}
    />
  ),

  a: ({ href = "", children, className, ...props }: AnchorProps) => {
    const isInternalLink = href.startsWith("/");

    if (isInternalLink) {
      return (
        <Link
          href={href}
          className={cn(
            "text-cyan-300 underline-offset-4 hover:underline",
            className,
          )}
          {...props}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "text-cyan-300 underline-offset-4 hover:underline",
          className,
        )}
        {...props}
      >
        {children}
      </a>
    );
  },

  hr: () => <hr className="my-12 border-white/10" />,

  TechBadge,
  Callout,
  TechnicalDecision,
  DataModel,
  DataModelEntity,
};