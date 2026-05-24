import Link from "next/link";
import { db } from "@/lib/db";
import { matches, occupations } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getCurrentProfile, getCurrentUser } from "@/lib/session";
import { getDict, getLocale } from "@/lib/i18n";
import { localizeOccupation, localizeKind } from "@/lib/i18n/localize-occupation";

export const dynamic = "force-dynamic";

export default async function RoadmapPage() {
  const d = await getDict();
  const locale = await getLocale();
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();

  if (!user || !profile) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-50">{d.roadmap.noProfileTitle}</h1>
        <p className="mt-3 text-ink-300">{d.roadmap.noProfileBody}</p>
        <div className="mt-8">
          <Link className="btn-primary" href="/assessment">
            {d.landing.ctaStart}
          </Link>
        </div>
      </div>
    );
  }

  const topMatch = await db
    .select({ m: matches, o: occupations })
    .from(matches)
    .innerJoin(occupations, eq(matches.occupationId, occupations.id))
    .where(eq(matches.userId, user.id))
    .orderBy(desc(matches.composite))
    .limit(1);

  if (topMatch.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-50">{d.roadmap.noMatchesTitle}</h1>
        <p className="mt-3 text-ink-300">{d.roadmap.noMatchesBody}</p>
        <div className="mt-8">
          <Link className="btn-primary" href="/assessment">
            {d.roadmap.retake}
          </Link>
        </div>
      </div>
    );
  }

  const target = localizeOccupation(topMatch[0].o, locale);
  const pathways = target.pathways ?? [];
  const grouped = {
    now: pathways.filter((p) => p.phase === "now"),
    near: pathways.filter((p) => p.phase === "near"),
    mid: pathways.filter((p) => p.phase === "mid"),
    long: pathways.filter((p) => p.phase === "long"),
  };

  const phaseConfig = {
    now: { label: d.roadmap.phaseNow, sub: d.roadmap.phaseNowSub, color: "from-accent to-accent-soft" },
    near: { label: d.roadmap.phaseNear, sub: d.roadmap.phaseNearSub, color: "from-accent-soft to-accent-glow" },
    mid: { label: d.roadmap.phaseMid, sub: d.roadmap.phaseMidSub, color: "from-signal-good to-emerald-400" },
    long: { label: d.roadmap.phaseLong, sub: d.roadmap.phaseLongSub, color: "from-signal-warn to-amber-300" },
  } as const;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
      <div className="mb-10 grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">{d.roadmap.kicker}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
            {d.roadmap.titlePrefix}{" "}
            <Link
              href={`/careers/${target.slug}`}
              className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              {target.title}
            </Link>
          </h1>
          <p className="mt-3 max-w-2xl text-ink-300">{d.roadmap.lead}</p>
        </div>
        <div className="surface flex items-center gap-4 p-4">
          <div>
            <p className="num text-3xl font-semibold tracking-tight text-ink-50">
              {topMatch[0].m.composite}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-ink-400">{d.roadmap.composite}</p>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div className="flex-1 text-xs text-ink-300">
            <p>
              {d.careers.fit}{" "}
              <span className="num font-semibold text-ink-100">{Math.round(topMatch[0].m.fitScore)}</span>
            </p>
            <p>
              {d.dashboard.ringResilience}{" "}
              <span className="num font-semibold text-ink-100">{Math.round(topMatch[0].m.resilienceScore)}</span>
            </p>
            <p>
              {d.careers.tenYearGrowth}{" "}
              <span className="num font-semibold text-ink-100">{Math.round(topMatch[0].m.growthScore)}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent md:block" />

        <div className="grid gap-6 md:grid-cols-4">
          {(["now", "near", "mid", "long"] as const).map((phase) => {
            const c = phaseConfig[phase];
            const items = grouped[phase];
            return (
              <div key={phase} className="relative flex flex-col">
                <div className="relative mb-3 flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full bg-gradient-to-br ${c.color} shadow-glow`} />
                  <div>
                    <p className="text-sm font-semibold text-ink-50">{c.label}</p>
                    <p className="text-[10px] uppercase tracking-widest text-ink-400">{c.sub}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  {items.map((node, i) => (
                    <RoadmapNode key={i} node={{ ...node, kind: localizeKind(node.kind, locale) }} />
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-xl border border-dashed border-white/10 p-4 text-xs text-ink-500">
                      {d.roadmap.empty}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
          {d.roadmap.planB}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <PivotCard title={d.roadmap.pivot1Title} body={d.roadmap.pivot1Body} tag="01" />
          <PivotCard title={d.roadmap.pivot2Title} body={d.roadmap.pivot2Body} tag="02" />
          <PivotCard title={d.roadmap.pivot3Title} body={d.roadmap.pivot3Body} tag="03" />
        </div>
      </section>
    </div>
  );
}

function PivotCard({ title, body, tag }: { title: string; body: string; tag: string }) {
  return (
    <div className="surface p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">{tag}</p>
      <h3 className="mt-2 text-sm font-semibold text-ink-50">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-ink-300">{body}</p>
    </div>
  );
}

function RoadmapNode({
  node,
}: {
  node: { phase: string; title: string; detail: string; kind: string };
}) {
  return (
    <div className="surface group p-4 transition-all hover:border-accent/30">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-ink-400">
        <span>{node.kind}</span>
      </div>
      <h3 className="mt-2 text-sm font-semibold text-ink-50">{node.title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-ink-300">{node.detail}</p>
    </div>
  );
}
