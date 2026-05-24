import Link from "next/link";
import { db } from "@/lib/db";
import { matches, occupations } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getCurrentProfile, getCurrentUser } from "@/lib/session";
import FutureReadinessRing from "@/components/future-readiness-ring";
import CareerCard from "@/components/career-card";
import type { TraitKey } from "@/lib/ai/traits";
import { getDict, getLocale } from "@/lib/i18n";
import { localizeOccupation } from "@/lib/i18n/localize-occupation";
import { loadUserContext } from "@/lib/user-context";
import { inArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // Parallelize independent reads — no need to await sequentially.
  const [d, locale, user, profile] = await Promise.all([
    getDict(),
    getLocale(),
    getCurrentUser(),
    getCurrentProfile(),
  ]);

  if (!user || !profile) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-50">{d.dashboard.noProfileTitle}</h1>
        <p className="mt-3 text-ink-300">{d.dashboard.noProfileBody}</p>
        <div className="mt-8">
          <Link className="btn-primary" href="/assessment">
            {d.landing.ctaStart}
          </Link>
        </div>
      </div>
    );
  }

  // Parallelize matches lookup + user context.
  const [rawMatches, userCtx] = await Promise.all([
    db
      .select({ m: matches, o: occupations })
      .from(matches)
      .innerJoin(occupations, eq(matches.occupationId, occupations.id))
      .where(eq(matches.userId, user.id))
      .orderBy(desc(matches.composite)),
    loadUserContext(user.id),
  ]);

  const top = rawMatches.slice(0, 5).map((row) => ({ m: row.m, o: localizeOccupation(row.o, locale) }));

  const statedOccupations = userCtx.targetProfessionSlugs.length
    ? (await db.select().from(occupations).where(inArray(occupations.slug, userCtx.targetProfessionSlugs))).map((o) =>
        localizeOccupation(o, locale)
      )
    : [];
  const traits = (profile.traits ?? {}) as Record<TraitKey, number>;
  const topTraits = Object.entries(traits)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6) as Array<[TraitKey, number]>;

  const headlineLabel = ratingLabel(profile.futureReadiness ?? 0, d);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-8">
          <div className="surface relative overflow-hidden p-8">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">
              {d.dashboard.kicker}
            </p>
            <div className="mt-6 flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10">
              <FutureReadinessRing
                overall={profile.futureReadiness ?? 0}
                direction={profile.directionScore ?? 0}
                resilience={profile.resilienceScore ?? 0}
                skill={profile.skillScore ?? 0}
                label={d.dashboard.futureReadiness}
              />
              <div className="flex-1">
                <h1 className="text-2xl font-semibold tracking-tight text-ink-50">
                  {d.dashboard.headline(headlineLabel)}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">
                  {profile.narrative || d.dashboard.retakePortrait}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
                  <RingStat color="bg-accent" label={d.dashboard.ringDirection} value={profile.directionScore ?? 0} />
                  <RingStat color="bg-signal-good" label={d.dashboard.ringResilience} value={profile.resilienceScore ?? 0} />
                  <RingStat color="bg-signal-warn" label={d.dashboard.ringSkill} value={profile.skillScore ?? 0} />
                </div>
              </div>
            </div>
          </div>

          <div className="surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
                {d.dashboard.whatWeRead}
              </h2>
              <Link href="/assessment" className="text-xs text-accent-soft hover:text-accent-glow">
                {d.common.retake} →
              </Link>
            </div>
            <div className="space-y-3">
              {topTraits.map(([key, val]) => (
                <TraitBar key={key} label={d.traits[key]} value={val} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.dashboard.topMatches}
            </h2>
            <Link href="/careers" className="text-xs text-accent-soft hover:text-accent-glow">
              {d.common.seeAll} →
            </Link>
          </div>
          <div className="space-y-4">
            {top.map((row, i) => (
              <CareerCard key={row.o.id} occ={row.o} fitScore={Math.round(row.m.fitScore)} rank={i + 1} />
            ))}
            {top.length === 0 && (
              <div className="surface p-6 text-sm text-ink-300">{d.dashboard.noMatches}</div>
            )}
          </div>
        </div>
      </div>

      {statedOccupations.length > 0 && (
        <section className="mt-12">
          <div className="mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-300">
              {d.dashboard.statedGoalsTitle}
            </h2>
            <p className="mt-1 text-xs text-ink-400">{d.dashboard.statedGoalsSub}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {statedOccupations.map((o) => (
              <CareerCard key={o.id} occ={o} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <UpdateCard
          tag={d.dashboard.tagModel}
          title={d.dashboard.modelTitle}
          body={d.dashboard.modelBody}
        />
        <UpdateCard
          tag={d.dashboard.tagMarket}
          title={d.dashboard.marketTitle}
          body={d.dashboard.marketBody(top[0]?.o.title ?? "")}
        />
        <UpdateCard
          tag={d.dashboard.tagAction}
          title={d.dashboard.actionTitle}
          body={d.dashboard.actionBody}
          href="/roadmap"
          cta={d.dashboard.actionCta}
        />
      </div>
    </div>
  );
}

function RingStat({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
        <span className="text-ink-400">{label}</span>
      </div>
      <p className="num mt-1 text-lg font-semibold text-ink-50">{value}</p>
    </div>
  );
}

function TraitBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-ink-200">{label}</span>
        <span className="num text-ink-400">{pct}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-glow transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function UpdateCard({
  tag,
  title,
  body,
  href,
  cta,
}: {
  tag: string;
  title: string;
  body: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="surface flex flex-col p-5">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-accent-soft">{tag}</p>
      <h3 className="mt-2 text-sm font-semibold text-ink-50">{title}</h3>
      <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-300">{body}</p>
      {href && cta && (
        <Link href={href} className="mt-3 text-xs text-accent-soft hover:text-accent-glow">
          {cta}
        </Link>
      )}
    </div>
  );
}

function ratingLabel(n: number, d: Awaited<ReturnType<typeof getDict>>) {
  if (n >= 80) return d.dashboard.ratingWell;
  if (n >= 65) return d.dashboard.ratingOnTrack;
  if (n >= 50) return d.dashboard.ratingShape;
  return d.dashboard.ratingEarly;
}
