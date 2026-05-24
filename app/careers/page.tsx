import Link from "next/link";
import { db } from "@/lib/db";
import { occupations } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import CareerCard from "@/components/career-card";
import { getDict, getLocale } from "@/lib/i18n";
import { localizeOccupation } from "@/lib/i18n/localize-occupation";

export const dynamic = "force-dynamic";

export default async function CareersIndex() {
  const d = await getDict();
  const locale = await getLocale();
  const raw = await db.select().from(occupations).orderBy(asc(occupations.title));
  const all = raw.map((o) => localizeOccupation(o, locale)).sort((a, b) => a.title.localeCompare(b.title));
  const byCategory = new Map<string, typeof all>();
  for (const o of all) {
    if (!byCategory.has(o.category)) byCategory.set(o.category, [] as any);
    byCategory.get(o.category)!.push(o);
  }
  const cats = Array.from(byCategory.entries()).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">{d.careers.kicker}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          {d.careers.title}
        </h1>
        <p className="mt-3 max-w-2xl text-ink-300">{d.careers.lead(all.length, cats.length)}</p>
        <div className="mt-4 flex gap-2 text-xs">
          <Link href="/assessment" className="btn-secondary !py-2 !px-3">
            {d.careers.personalize}
          </Link>
        </div>
      </div>

      <div className="space-y-12">
        {cats.map(([cat, items]) => (
          <section key={cat}>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-300">
              {cat} <span className="text-ink-500">· {items.length}</span>
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {items.map((o) => (
                <CareerCard key={o.id} occ={o} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
