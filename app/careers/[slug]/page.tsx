import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { occupations } from "@/lib/db/schema";
import { eq, inArray } from "drizzle-orm";
import { formatMoney, gradeColor, pctSigned, trendColor, trendLabel } from "@/lib/utils";
import AiRiskMeter from "@/components/ai-risk-meter";
import SalaryDistribution from "@/components/salary-distribution";
import CareerCard from "@/components/career-card";
import UniversityCard from "@/components/university-card";
import { getDict, getLocale } from "@/lib/i18n";
import { localizeOccupation, localizeKind } from "@/lib/i18n/localize-occupation";
import { localizeUniversity } from "@/lib/i18n/universities";
import { matchUniversities } from "@/lib/university-matching";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function CareerPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDict();
  const locale = await getLocale();
  const { slug } = await params;
  const rows = await db.select().from(occupations).where(eq(occupations.slug, slug)).limit(1);
  const baseOcc = rows[0];
  if (!baseOcc) notFound();
  const occ = localizeOccupation(baseOcc, locale);

  const adjacentsRaw = occ.adjacentOccupations?.length
    ? await db
        .select()
        .from(occupations)
        .where(inArray(occupations.slug, occ.adjacentOccupations))
    : [];
  const adjacents = adjacentsRaw.map((o) => localizeOccupation(o, locale));

  const growth = occ.growthForecast;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-4">
      <Link href="/careers" className="text-xs text-accent-soft hover:text-accent-glow">
        {d.careers.backToAtlas}
      </Link>

      <div className="surface relative mt-4 overflow-hidden p-8">
        <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">
              {occ.category}
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink-50 md:text-5xl">
              {occ.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-300">{occ.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {occ.keySkills?.slice(0, 6).map((s) => (
                <span key={s} className="pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <Stat
              label={d.careers.aiResilience}
              value={
                <span className={`num text-3xl font-semibold ${gradeColor(occ.aiRiskGrade)}`}>
                  {occ.aiRiskGrade}
                </span>
              }
              sub={d.careers.resistantPct(100 - occ.aiRisk)}
            />
            <Stat
              label={d.careers.growth10y}
              value={
                <span
                  className={`num text-3xl font-semibold ${
                    (growth?.tenYearPct ?? 0) >= 0 ? "text-signal-good" : "text-signal-risk"
                  }`}
                >
                  {pctSigned(growth?.tenYearPct ?? 0)}
                </span>
              }
              sub={
                growth
                  ? d.careers.confidenceBand(pctSigned(growth.confidenceLow), pctSigned(growth.confidenceHigh))
                  : ""
              }
            />
            <Stat
              label={d.careers.demandTrend}
              value={
                <span className={`text-xl font-semibold ${trendColor(occ.demandTrend)}`}>
                  {trendLabel(occ.demandTrend, d.trendLabel)}
                </span>
              }
              sub={d.careers.livePostings}
            />
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.careers.aiTaskTitle}
            </h2>
            <span className="pill">{d.careers.aiTaskCaption}</span>
          </div>
          <AiRiskMeter risk={occ.aiRisk} grade={occ.aiRiskGrade} />
          <p className="mt-5 text-sm leading-relaxed text-ink-200">{occ.aiRiskRationale}</p>

          <div className="mt-6 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              {d.careers.automationLevel}
            </p>
            {occ.tasks?.map((t) => (
              <div key={t.task} className="flex items-center gap-4">
                <div className="w-1/2 truncate text-sm text-ink-200">{t.task}</div>
                <div className="flex flex-1 items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full ${
                        t.automation > 70
                          ? "bg-signal-risk"
                          : t.automation > 45
                            ? "bg-signal-warn"
                            : "bg-signal-good"
                      }`}
                      style={{ width: `${t.automation}%` }}
                    />
                  </div>
                  <span className="num w-10 text-right text-xs text-ink-400">{t.automation}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.careers.salaryTitle}
            </h2>
            <p className="text-xs text-ink-400">{d.careers.salaryCaption}</p>
            <div className="mt-6">
              <SalaryDistribution
                p10={occ.salaryP10}
                p50={occ.salaryP50}
                p90={occ.salaryP90}
                labels={{ median: d.careers.median, tenth: d.careers.tenth, ninetieth: d.careers.ninetieth }}
              />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ink-400">{d.careers.salaryNote}</p>
          </div>

          <div className="surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.careers.educationTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-200">{occ.requiredEducation}</p>
          </div>
        </div>
      </section>

      <section className="mt-10 surface p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.careers.pathwayTitle}
            </h2>
            <p className="mt-1 text-xs text-ink-400">{d.careers.pathwaySub}</p>
          </div>
          <Link href="/roadmap" className="btn-secondary !py-2 !text-xs">
            {d.careers.buildRoadmap}
          </Link>
        </div>
        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px md:block">
            <div className="mx-auto h-full w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          </div>
          {occ.pathways?.map((p, idx) => (
            <PathwayStep
              key={idx}
              step={{ ...p, kind: localizeKind(p.kind, locale) }}
              idx={idx}
              phaseLabel={d.pathwayPhase[p.phase as "now" | "near" | "mid" | "long"]}
            />
          ))}
        </div>
      </section>

      {/* Top universities for this career */}
      <TopUniversitiesSection slug={slug} locale={locale} />

      {adjacents.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.careers.adjacent}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {adjacents.map((o) => (
              <CareerCard key={o.id} occ={o} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

async function TopUniversitiesSection({ slug, locale }: { slug: string; locale: "en" | "ru" | "uz" }) {
  const d = await getDict();
  const user = await getCurrentUser();
  const raw = await matchUniversities({ occupationSlug: slug, userRegion: user?.region ?? "US" }, 3);
  if (raw.length === 0) return null;
  const matches = raw.map((m) => ({ ...m, university: localizeUniversity(m.university, locale) }));
  return (
    <section className="mt-10">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
          {d.universities.recommendedForCareer}
        </h2>
        <Link
          href={`/universities?career=${slug}`}
          className="text-xs text-accent-soft hover:text-accent-glow"
        >
          {d.universities.seeAllUnis}
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {matches.map((m) => (
          <UniversityCard key={m.university.id} match={m} />
        ))}
      </div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{label}</p>
      <div className="mt-1">{value}</div>
      {sub && <p className="mt-1 text-xs text-ink-400">{sub}</p>}
    </div>
  );
}

function PathwayStep({
  step,
  idx,
  phaseLabel,
}: {
  step: { phase: string; title: string; detail: string; kind: string };
  idx: number;
  phaseLabel: string;
}) {
  return (
    <div className="relative">
      <div className="surface relative z-10 flex h-full flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="num text-xs font-semibold tracking-widest text-accent-soft">
            0{idx + 1}
          </span>
          <span className="pill">{phaseLabel}</span>
        </div>
        <h3 className="text-sm font-semibold text-ink-50">{step.title}</h3>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-300">{step.detail}</p>
        <span className="mt-3 text-[10px] uppercase tracking-widest text-ink-500">
          {step.kind}
        </span>
      </div>
    </div>
  );
}
