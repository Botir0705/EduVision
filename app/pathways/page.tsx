import Link from "next/link";
import { db } from "@/lib/db";
import { educationPathways } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { formatMoney } from "@/lib/utils";
import { getDict, getLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const TYPE_ICON: Record<string, string> = {
  bootcamp: "🚀",
  certification: "🎓",
  online_program: "💻",
  vocational: "🛠",
  apprenticeship: "⚙️",
  community_college: "🏫",
};

export default async function PathwaysPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const d = await getDict();
  const locale = await getLocale();
  const { type } = await searchParams;

  const all = await db.select().from(educationPathways).orderBy(asc(educationPathways.cost));
  const filtered = type ? all.filter((p) => p.type === type) : all;

  const types = ["bootcamp", "certification", "online_program", "vocational", "apprenticeship", "community_college"] as const;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">{d.pathways.pageKicker}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          {d.pathways.pageTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-ink-300">{d.pathways.pageLead(all.length)}</p>
      </div>

      {/* Type filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/pathways"
          className={`pill !text-xs ${!type ? "border-accent/40 bg-accent/10 text-accent-glow" : ""}`}
        >
          {d.pathways.filterAll}
        </Link>
        {types.map((t) => (
          <Link
            key={t}
            href={`/pathways?type=${t}`}
            className={`pill !text-xs ${type === t ? "border-accent/40 bg-accent/10 text-accent-glow" : ""}`}
          >
            <span className="mr-1">{TYPE_ICON[t]}</span>
            {d.pathways.typeLabels[t]}
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="surface group relative overflow-hidden p-6 transition-all hover:border-accent/30"
          >
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl"
              style={{ background: `${p.accentColor ?? "#7c5cff"}33`, opacity: 0.4 }}
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="pill">
                  <span className="mr-1">{TYPE_ICON[p.type]}</span>
                  {d.pathways.typeLabels[p.type]}
                </span>
                {p.cost === 0 && (
                  <span className="rounded-full border border-signal-good/40 bg-signal-good/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-signal-good">
                    {d.pathways.freeBadge}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-ink-50">{p.name}</h3>
              <p className="mt-1 text-xs text-ink-400">{p.provider}</p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-300">{p.description}</p>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/5 pt-4 text-xs">
                <div>
                  <p className="text-ink-400">{d.pathways.weeks(p.durationWeeks ?? 0)}</p>
                  <p className="num mt-1 font-semibold text-ink-100">
                    {p.cost === 0 ? d.pathways.freeBadge : formatMoney(p.cost)}
                  </p>
                </div>
                <div>
                  <p className="text-ink-400">{d.pathways.outcomeRate}</p>
                  <p className="num mt-1 font-semibold text-signal-good">{p.outcomeRate ?? 0}%</p>
                </div>
                <div>
                  <p className="text-ink-400">{d.pathways.medianSalaryShort}</p>
                  <p className="num mt-1 font-semibold text-ink-100">
                    {p.medianOutcomeSalary && p.medianOutcomeSalary > 0
                      ? formatMoney(p.medianOutcomeSalary)
                      : d.pathways.noSalaryData}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-ink-500">
                {p.isOnline === 1 ? d.pathways.online : d.pathways.onsite}
                {p.country && <span>· {p.country}</span>}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="surface col-span-full p-8 text-center text-sm text-ink-300">{d.pathways.empty}</div>
        )}
      </div>
    </div>
  );
}
