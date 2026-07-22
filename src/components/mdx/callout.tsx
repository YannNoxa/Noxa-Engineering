import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CalloutProps = {
  title?: string;
  children: ReactNode;
  variant?: "default" | "success" | "warning";
};

export function Callout({
  title,
  children,
  variant = "default",
}: CalloutProps) {
  return (
    <aside
      className={cn(
        "my-8 rounded-xl border p-5",
        variant === "default" &&
          "border-indigo-400/20 bg-indigo-400/5",
        variant === "success" &&
          "border-emerald-400/20 bg-emerald-400/5",
        variant === "warning" &&
          "border-amber-400/20 bg-amber-400/5",
      )}
    >
      {title ? (
        <p className="font-semibold text-white">{title}</p>
      ) : null}

      <div className="mt-2 leading-7 text-zinc-300">
        {children}
      </div>
    </aside>
  );
}