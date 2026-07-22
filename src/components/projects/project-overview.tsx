import { TechBadge } from "@/components/shared/tech-badge";

type ProjectOverviewProps = {
  role?: string;
  duration?: string;
  context?: string;
  status: string;
  stack: string[];
};

export function ProjectOverview({
  role,
  duration,
  context,
  status,
  stack,
}: ProjectOverviewProps) {
  return (
    <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2 className="text-lg font-semibold text-white">
        Vue d’ensemble
      </h2>

      <dl className="mt-6 space-y-5">
        {role ? (
          <div>
            <dt className="text-sm text-zinc-500">Rôle</dt>
            <dd className="mt-1 text-zinc-200">{role}</dd>
          </div>
        ) : null}

        {duration ? (
          <div>
            <dt className="text-sm text-zinc-500">Durée</dt>
            <dd className="mt-1 text-zinc-200">{duration}</dd>
          </div>
        ) : null}

        {context ? (
          <div>
            <dt className="text-sm text-zinc-500">Contexte</dt>
            <dd className="mt-1 leading-7 text-zinc-300">
              {context}
            </dd>
          </div>
        ) : null}

        <div>
          <dt className="text-sm text-zinc-500">Statut</dt>
          <dd className="mt-1 text-zinc-200">{status}</dd>
        </div>

        <div>
          <dt className="text-sm text-zinc-500">Technologies</dt>

          <dd className="mt-3 flex flex-wrap gap-2">
            {stack.map((technology) => (
              <TechBadge
                key={technology}
                label={technology}
              />
            ))}
          </dd>
        </div>
      </dl>
    </aside>
  );
}