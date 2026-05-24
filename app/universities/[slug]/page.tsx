import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { universities, occupations } from "@/lib/db/schema";
import { eq, inArray } from "drizzle-orm";
import { formatMoney } from "@/lib/utils";
import { localizeUniversity } from "@/lib/i18n/universities";
import { localizeOccupation } from "@/lib/i18n/localize-occupation";
import { getDict, getLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const FLAGS: Record<string, string> = {
  US: "🇺🇸", GB: "🇬🇧", CA: "🇨🇦", DE: "🇩🇪", CH: "🇨🇭", FI: "🇫🇮",
  SG: "🇸🇬", CN: "🇨🇳", KR: "🇰🇷", RU: "🇷🇺", UZ: "🇺🇿",
};

export default async function UniversityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDict();
  const locale = await getLocale();
  const { slug } = await params;

  const rows = await db.select().from(universities).where(eq(universities.slug, slug)).limit(1);
  if (!rows[0]) notFound();
  const u = localizeUniversity(rows[0], locale);

  // Pull localized career titles for the careerFit table
  const slugs = u.careerFit?.map((c) => c.occupationSlug) ?? [];
  const occRows = slugs.length
    ? await db.select().from(occupations).where(inArray(occupations.slug, slugs))
    : [];
  const occBySlug = new Map(occRows.map((o) => [o.slug, localizeOccupation(o, locale)]));

  const accent = u.accentColor ?? "#7c5cff";
  const flag = FLAGS[u.countryCode] ?? "🌐";
  const totalInternational = (u.tuitionInternational ?? 0) + (u.livingCost ?? 0);
  const totalDomestic = (u.tuitionDomestic ?? 0) + (u.livingCost ?? 0);
  const sorted = (u.careerFit ?? []).slice().sort((a, b) => b.score - a.score);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-4">
      <Link href="/universities" className="text-xs text-accent-soft hover:text-accent-glow">
        {d.universities.back}
      </Link>

      {/* Hero */}
      <div className="surface relative mt-4 overflow-hidden p-8">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: `${accent}40`, opacity: 0.5 }}
        />
        <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="flex items-center gap-2 text-xs text-ink-400">
              <span className="text-base">{flag}</span>
              <span>{u.city}, {u.country}</span>
              {u.globalRank && (
                <>
                  <span className="text-ink-600">·</span>
                  <span className="num">{d.universities.globalRank} #{u.globalRank}</span>
                </>
              )}
            </div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink-50 md:text-5xl">{u.name}</h1>
            {u.shortName && u.shortName !== u.name && (
              <p className="mt-1 text-sm uppercase tracking-widest text-ink-500">{u.shortName}</p>
            )}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-300">{u.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="pill">{d.universities.uniType[u.type as keyof typeof d.universities.uniType]}</span>
              {u.campusType && (
                <span className="pill">
                  {d.universities.campusType[u.campusType as keyof typeof d.universities.campusType]}
                </span>
              )}
              {u.founded && <span className="pill">{d.universities.foundedIn} {u.founded}</span>}
              {u.languages?.map((l) => <span key={l} className="pill">{l}</span>)}
            </div>
          </div>

          {/* KPI panel */}
          <div className="space-y-3 rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <Kpi label={d.universities.acceptanceRate} value={`${u.acceptanceRate ?? "—"}%`} />
            <Kpi label={d.universities.employability} value={`${u.employmentRate6mo ?? "—"}%`} accent={accent} />
            <Kpi label={d.universities.medianSalary} value={formatMoney(u.medianStartingSalary)} />
            <Kpi label={d.universities.futureReadiness} value={u.futureReadinessScore ?? "—"} bar={u.futureReadinessScore ?? 0} accent={accent} />
            <Kpi label={d.universities.aiStrength} value={u.aiProgramsStrength ?? "—"} bar={u.aiProgramsStrength ?? 0} accent={accent} />
          </div>
        </div>
      </div>

      {/* Cost panel */}
      <section className="mt-10 grid gap-6 md:grid-cols-[1.2fr_1fr]">
        <div className="surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.tuitionAnnual} & {d.universities.livingCost.toLowerCase()}
          </h2>
          <p className="text-xs text-ink-400">{d.universities.totalCostNote}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <CostCard
              title={d.universities.domesticTuition}
              tuition={u.tuitionDomestic ?? 0}
              living={u.livingCost ?? 0}
              total={totalDomestic}
              accent={accent}
            />
            <CostCard
              title={d.universities.internationalTuition}
              tuition={u.tuitionInternational ?? 0}
              living={u.livingCost ?? 0}
              total={totalInternational}
              accent={accent}
            />
          </div>

          {u.scholarshipsAvailable === 1 && u.scholarshipNote && (
            <div className="mt-6 rounded-xl border border-signal-good/20 bg-signal-good/[0.04] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-signal-good">
                {d.universities.scholarshipsTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">{u.scholarshipNote}</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.overview}
          </h2>
          <div className="mt-4 space-y-3">
            <Row label={d.universities.studentBody} value={(u.studentBody ?? 0).toLocaleString()} />
            <Row label={d.universities.international} value={`${u.internationalPct ?? 0}%`} />
            <Row label={d.universities.languagesLabel} value={u.languages?.join(", ") ?? "—"} />
            <Row label={d.universities.foundedIn} value={String(u.founded ?? "—")} />
          </div>
        </div>
      </section>

      {/* Career fit table */}
      {sorted.length > 0 && (
        <section className="mt-10 surface p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.outcomesTitle}
          </h2>
          <div className="space-y-3">
            {sorted.map((c) => {
              const occ = occBySlug.get(c.occupationSlug);
              const title = occ?.title ?? c.occupationSlug;
              return (
                <div key={c.occupationSlug} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <Link href={`/careers/${c.occupationSlug}`} className="text-sm font-semibold text-ink-50 hover:text-accent-glow">
                        {title}
                      </Link>
                      <p className="text-xs text-ink-400">{c.programName}</p>
                    </div>
                    <div className="num text-2xl font-semibold" style={{ color: accent }}>
                      {c.score}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-300">{c.rationale}</p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full transition-all duration-700"
                      style={{ width: `${c.score}%`, background: `linear-gradient(90deg, ${accent}80, ${accent})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Programs */}
      {u.programs && u.programs.length > 0 && (
        <section className="mt-10 surface p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.programs}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {u.programs.map((p, i) => (
              <div key={i} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-sm font-semibold text-ink-50">{p.name}</p>
                <p className="mt-1 text-xs text-ink-400">
                  {d.universities.programLevel[p.level]} · {d.universities.durationYears(p.durationYears)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Industry partners */}
      {u.industryPartnerships && u.industryPartnerships.length > 0 && (
        <section className="mt-10 surface p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.industryPartners}
          </h2>
          <div className="flex flex-wrap gap-2">
            {u.industryPartnerships.map((p) => (
              <span key={p} className="pill text-xs">{p}</span>
            ))}
          </div>
        </section>
      )}

      {/* Notable alumni */}
      {u.notableAlumni && u.notableAlumni.length > 0 && (
        <section className="mt-10 surface p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
            {d.universities.alumniTitle}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {u.notableAlumni.map((a, i) => (
              <div key={i} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="text-sm font-semibold text-ink-50">{a.name}</p>
                <p className="mt-1 text-xs text-ink-400">{a.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Kpi({
  label,
  value,
  bar,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  bar?: number;
  accent?: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{label}</p>
      <p className="num mt-1 text-2xl font-semibold text-ink-50">{value}</p>
      {bar !== undefined && (
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full transition-all duration-700"
            style={{ width: `${bar}%`, background: `linear-gradient(90deg, ${accent}80, ${accent ?? "#7c5cff"})` }}
          />
        </div>
      )}
    </div>
  );
}

function CostCard({
  title,
  tuition,
  living,
  total,
  accent,
}: {
  title: string;
  tuition: number;
  living: number;
  total: number;
  accent: string;
}) {
  const tuitionPct = total > 0 ? (tuition / total) * 100 : 0;
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{title}</p>
      <p className="num mt-2 text-2xl font-semibold text-ink-50">{formatMoney(total)}</p>
      <div className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <div className="h-full" style={{ width: `${tuitionPct}%`, background: accent }} />
        <div className="h-full flex-1 bg-white/15" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-ink-400">
        <span>
          <span className="inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: accent }} />{" "}
          {formatMoney(tuition)} tuition
        </span>
        <span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/30 align-middle" /> {formatMoney(living)} living
        </span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-ink-400">{label}</span>
      <span className="font-medium text-ink-100">{value}</span>
    </div>
  );
}
