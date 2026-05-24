import Link from "next/link";
import { db } from "@/lib/db";
import { matches as matchesT, occupations as occupationsT, universities as universitiesT } from "@/lib/db/schema";
import { eq, desc, asc } from "drizzle-orm";
import { getCurrentProfile, getCurrentUser } from "@/lib/session";
import { matchUniversities } from "@/lib/university-matching";
import { localizeOccupation } from "@/lib/i18n/localize-occupation";
import { localizeUniversity } from "@/lib/i18n/universities";
import { getDict, getLocale } from "@/lib/i18n";
import { loadUserContext } from "@/lib/user-context";
import UniversityCard from "@/components/university-card";

export const dynamic = "force-dynamic";

export default async function UniversitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; country?: string; budget?: string; sort?: string }>;
}) {
  const [d, locale, sp, user, profile] = await Promise.all([
    getDict(),
    getLocale(),
    searchParams,
    getCurrentUser(),
    getCurrentProfile(),
  ]);

  // Determine target career: query > top match
  let targetCareerSlug = sp.career;
  if (!targetCareerSlug && user && profile) {
    const top = await db
      .select({ slug: occupationsT.slug })
      .from(matchesT)
      .innerJoin(occupationsT, eq(matchesT.occupationId, occupationsT.id))
      .where(eq(matchesT.userId, user.id))
      .orderBy(desc(matchesT.composite))
      .limit(1);
    targetCareerSlug = top[0]?.slug;
  }

  const occRow = targetCareerSlug
    ? (await db.select().from(occupationsT).where(eq(occupationsT.slug, targetCareerSlug)).limit(1))[0]
    : undefined;
  const occLocalized = occRow ? localizeOccupation(occRow, locale) : undefined;

  const budget = sp.budget ? parseInt(sp.budget, 10) : undefined;
  const country = sp.country;
  const sort = sp.sort ?? "compatibility";

  const userCtx = await loadUserContext(user?.id);

  // Get all candidate matches, then filter + sort
  let all = await matchUniversities(
    {
      occupationSlug: targetCareerSlug,
      userRegion: user?.region ?? "US",
      budgetUsd: budget,
      preferredCountry: country,
      userContext: userCtx,
    },
    50
  );
  if (country) all = all.filter((m) => m.university.country === country);

  all = all.map((m) => ({ ...m, university: localizeUniversity(m.university, locale) }));

  if (sort === "roi") {
    all.sort((a, b) => {
      const aRoi = (a.university.medianStartingSalary ?? 0) / Math.max(1000, a.university.tuitionInternational ?? 0);
      const bRoi = (b.university.medianStartingSalary ?? 0) / Math.max(1000, b.university.tuitionInternational ?? 0);
      return bRoi - aRoi;
    });
  } else if (sort === "rank") {
    all.sort((a, b) => (a.university.globalRank ?? 9999) - (b.university.globalRank ?? 9999));
  } else if (sort === "employability") {
    all.sort((a, b) => (b.university.employmentRate6mo ?? 0) - (a.university.employmentRate6mo ?? 0));
  }

  // Distinct countries for the filter
  const allCountries = await db
    .selectDistinct({ country: universitiesT.country, countryCode: universitiesT.countryCode })
    .from(universitiesT)
    .orderBy(asc(universitiesT.country));

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">{d.universities.pageKicker}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          {d.universities.pageTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-ink-300">
          {d.universities.pageLead(all.length, allCountries.length)}
        </p>
      </div>

      {/* AI insight banner */}
      <div className="surface relative mb-8 overflow-hidden p-5">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-accent-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
            {d.universities.aiInsight}
          </div>
          <p className="text-sm leading-relaxed text-ink-200">
            {occLocalized ? (
              <>
                {d.universities.basedOnTraits}.{" "}
                <span className="font-medium text-ink-50">
                  {d.universities.filterCareer}: {occLocalized.title}
                </span>
                {" — "}
                <Link href="/careers" className="text-accent-soft hover:text-accent-glow">
                  {locale === "ru" ? "сменить" : locale === "uz" ? "almashtirish" : "change"}
                </Link>
              </>
            ) : (
              <>
                {d.universities.noCareerSelected}{" "}
                <Link href="/assessment" className="text-accent-soft hover:text-accent-glow">
                  →
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Filters */}
      <form className="mb-8 flex flex-wrap items-end gap-3" method="get">
        {targetCareerSlug && <input type="hidden" name="career" value={targetCareerSlug} />}
        <Select
          name="country"
          label={d.universities.filterCountry}
          defaultValue={country ?? ""}
          options={[
            { value: "", label: d.universities.filterAll },
            ...allCountries.map((c) => ({ value: c.country, label: c.country })),
          ]}
        />
        <Select
          name="budget"
          label={d.universities.filterBudget}
          defaultValue={sp.budget ?? ""}
          options={[
            { value: "", label: d.universities.filterAnyBudget },
            { value: "10000", label: "≤ $10k" },
            { value: "25000", label: "≤ $25k" },
            { value: "50000", label: "≤ $50k" },
            { value: "100000", label: "≤ $100k" },
          ]}
        />
        <Select
          name="sort"
          label={d.universities.sortLabel}
          defaultValue={sort}
          options={[
            { value: "compatibility", label: d.universities.sortByCompatibility },
            { value: "roi", label: d.universities.sortByROI },
            { value: "rank", label: d.universities.sortByRank },
            { value: "employability", label: d.universities.sortByEmployability },
          ]}
        />
        <button type="submit" className="btn-secondary !py-2 !text-xs">
          {locale === "ru" ? "Применить" : locale === "uz" ? "Qo'llash" : "Apply"}
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {all.map((m) => (
          <UniversityCard key={m.university.id} match={m} />
        ))}
        {all.length === 0 && (
          <div className="surface col-span-full p-8 text-center text-sm text-ink-300">
            {d.universities.noMatches}
          </div>
        )}
      </div>
    </div>
  );
}

function Select({
  name,
  label,
  defaultValue,
  options,
}: {
  name: string;
  label: string;
  defaultValue: string;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{label}</label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-ink-100 hover:bg-white/[0.06] focus:border-accent/50 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-ink-900">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
