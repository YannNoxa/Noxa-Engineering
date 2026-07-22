import type { ReactNode } from "react";

type TechnicalDecisionProps = {
  title: string;
  problem: string;
  solution: string;
  children?: ReactNode;
};

export function TechnicalDecision({
  title,
  problem,
  solution,
  children,
}: TechnicalDecisionProps) {
  return (
    <section className="my-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-rose-300">
            Problème
          </p>

          <p className="mt-2 leading-7 text-zinc-300">
            {problem}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-emerald-300">
            Solution
          </p>

          <p className="mt-2 leading-7 text-zinc-300">
            {solution}
          </p>
        </div>
      </div>

      {children ? (
        <div className="mt-6 border-t border-white/10 pt-5 text-zinc-400">
          {children}
        </div>
      ) : null}
    </section>
  );
}