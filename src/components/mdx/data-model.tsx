import type { ReactNode } from "react";

type DataModelProps = {
  children?: ReactNode;
};

type DataModelEntityProps = {
  name: string;
  description: string;
  fields?: string[];
};

export function DataModel({ children }: DataModelProps) {
  if (!children) {
    return null;
  }

  return (
    <div className="my-8 grid gap-4 md:grid-cols-2">
      {children}
    </div>
  );
}

export function DataModelEntity({
  name,
  description,
  fields = [],
}: DataModelEntityProps) {
  return (
    <article className="rounded-xl border border-white/10 bg-black/20 p-5">
      <h3 className="font-mono text-lg font-semibold text-cyan-300">
        {name}
      </h3>

      <p className="mt-3 leading-7 text-zinc-400">
        {description}
      </p>

      {fields.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {fields.map((field) => (
            <li
              key={field}
              className="font-mono text-sm text-zinc-300"
            >
              {field}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}