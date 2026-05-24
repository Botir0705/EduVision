import Link from "next/link";
import { db } from "@/lib/db";
import { occupations } from "@/lib/db/schema";
import { gradeColor, pctSigned } from "@/lib/utils";
import { desc, asc } from "drizzle-orm";
import { getDict, getLocale } from "@/lib/i18n";
import { localizeOccupation } from "@/lib/i18n/localize-occupation";

export default async function LandingPage() {
  const d = await getDict();
  const locale = await getLocale();
  let resilient: any[] = [];
  let atRisk: any[] = [];
  try {
    const r = await db.select().from(occupations).orderBy(asc(occupations.aiRisk)).limit(4);
    const a = await db.select().from(occupations).orderBy(desc(occupations.aiRisk)).limit(4);
    resilient = r.map((o) => localizeOccupation(o, locale));
    atRisk = a.map((o) => localizeOccupation(o, locale));
  } catch {
    // DB not seeded yet — render empty state.
  }

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <span className="pill">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-good animate-pulse-soft" />
                {d.landing.heroPill}
              </span>
            </div>
            <h1 className="h-display text-balance text-ink-50">
              {d.landing.heroTitleA}
              <span className="bg-gradient-to-r from-accent-soft to-accent-glow bg-clip-text text-transparent">
                {" "}
                {d.landing.heroTitleB}
              </span>
            </h1>
            <p className="mt-6 text-balance text-lg leading-relaxed text-ink-300">{d.landing.heroBody}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link className="btn-primary" href="/assessment">
                {d.landing.ctaStart}
              </Link>
              <Link className="btn-secondary" href="/careers">
                {d.landing.ctaBrowse}
              </Link>
            </div>
            <p className="mt-6 text-xs text-ink-400">{d.landing.ctaNote}</p>
          </div>
        </div>
      </section>

      {/* Mission band */}
      <section className="border-b border-white/5 bg-ink-950/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-3">
            <Stat number={d.landing.statRatio} label={d.landing.statRatioLabel} note={d.landing.statRatioNote} />
            <Stat number={d.landing.statTasks} label={d.landing.statTasksLabel} note={d.landing.statTasksNote} />
            <Stat number={d.landing.statKids} label={d.landing.statKidsLabel} note={d.landing.statKidsNote} />
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-16 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">
              {d.landing.howItWorks}
            </p>
            <h2 className="h-section mt-3 text-ink-50">{d.landing.howTitle}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard n="01" title={d.landing.f1Title} body={d.landing.f1Body} />
            <FeatureCard n="02" title={d.landing.f2Title} body={d.landing.f2Body} />
            <FeatureCard n="03" title={d.landing.f3Title} body={d.landing.f3Body} />
          </div>
        </div>
      </section>

      {/* AI Risk teaser */}
      <section className="border-b border-white/5 bg-ink-950/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12 grid items-end gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">
                {d.landing.aiOverlay}
              </p>
              <h2 className="h-section mt-3 text-ink-50">{d.landing.aiTitle}</h2>
            </div>
            <p className="text-ink-300">{d.landing.aiBody}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="surface p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-signal-good" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-200">
                  {d.landing.mostResilient}
                </h3>
              </div>
              <ul className="space-y-3">
                {resilient.map((o) => <CareerLine key={o.id} occ={o} />)}
                {resilient.length === 0 && <EmptyHint before={d.landing.emptyHint} after={d.landing.emptyHintAfter} />}
              </ul>
            </div>
            <div className="surface p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-signal-risk" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-200">
                  {d.landing.mostAtRisk}
                </h3>
              </div>
              <ul className="space-y-3">
                {atRisk.map((o) => <CareerLine key={o.id} occ={o} />)}
                {atRisk.length === 0 && <EmptyHint before={d.landing.emptyHint} after={d.landing.emptyHintAfter} />}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="h-section text-ink-50">{d.landing.bigCtaTitle}</h2>
          <p className="mt-4 text-ink-300">{d.landing.bigCtaBody}</p>
          <div className="mt-8 flex justify-center">
            <Link className="btn-primary" href="/assessment">
              {d.landing.ctaStart}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-xs text-ink-400 md:flex-row">
          <p>{d.landing.footerLeft}</p>
          <p>{d.landing.footerRight}</p>
        </div>
      </footer>
    </div>
  );
}

function Stat({ number, label, note }: { number: string; label: string; note: string }) {
  return (
    <div>
      <p className="num text-5xl font-semibold tracking-tight text-ink-50">{number}</p>
      <p className="mt-2 text-sm font-medium text-ink-200">{label}</p>
      <p className="mt-1 text-xs text-ink-400">{note}</p>
    </div>
  );
}

function FeatureCard({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="surface relative p-7">
      <p className="num text-xs font-medium tracking-widest text-accent-soft/70">{n}</p>
      <h3 className="mt-4 text-lg font-semibold text-ink-50">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">{body}</p>
    </div>
  );
}

function CareerLine({ occ }: { occ: any }) {
  const pct = occ.growthForecast?.tenYearPct ?? 0;
  return (
    <li className="flex items-center justify-between gap-4">
      <Link href={`/careers/${occ.slug}`} className="group flex flex-1 items-center gap-3 truncate">
        <span className={`num font-mono text-xs ${gradeColor(occ.aiRiskGrade)}`}>
          {occ.aiRiskGrade}
        </span>
        <span className="truncate text-sm text-ink-100 group-hover:text-ink-50">{occ.title}</span>
      </Link>
      <span className={`num text-xs ${pct >= 0 ? "text-signal-good" : "text-signal-risk"}`}>
        {pctSigned(pct)}
      </span>
    </li>
  );
}

function EmptyHint({ before, after }: { before: string; after: string }) {
  return (
    <li className="rounded-md border border-dashed border-white/10 p-3 text-xs text-ink-400">
      {before} <span className="font-mono text-ink-200">npm run db:reset</span> {after}
    </li>
  );
}
