import Link from "next/link";
import { formatMoney, pctSigned, trendColor, trendLabel } from "@/lib/utils";
import AiRiskMeter from "./ai-risk-meter";
import type { Occupation } from "@/lib/db/schema";
import { getDict } from "@/lib/i18n";

export default async function CareerCard({
  occ,
  fitScore,
  rank,
}: {
  occ: Occupation;
  fitScore?: number;
  rank?: number;
}) {
  const d = await getDict();
  const growth = occ.growthForecast?.tenYearPct ?? 0;
  return (
    <Link
      href={`/careers/${occ.slug}`}
      className="surface group block p-6 transition-all hover:border-accent/30 hover:bg-ink-900/80"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {rank !== undefined && (
            <p className="num text-xs font-semibold uppercase tracking-widest text-accent-soft">
              {d.careers.matchRank(rank)}
            </p>
          )}
          <h3 className="mt-1 text-lg font-semibold text-ink-50 group-hover:text-white">
            {occ.title}
          </h3>
          <p className="text-xs uppercase tracking-wider text-ink-400">{occ.category}</p>
        </div>
        {fitScore !== undefined && (
          <div className="text-right">
            <p className="num text-3xl font-semibold tracking-tight text-ink-50">{fitScore}</p>
            <p className="text-[10px] uppercase tracking-widest text-ink-400">{d.careers.fit}</p>
          </div>
        )}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-300">{occ.summary}</p>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-400">{d.careers.aiResilience}</span>
        </div>
        <AiRiskMeter risk={occ.aiRisk} grade={occ.aiRiskGrade} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/5 pt-4 text-xs">
        <div>
          <p className="text-ink-400">{d.careers.tenYearGrowth}</p>
          <p className={`num mt-1 font-semibold ${growth >= 0 ? "text-signal-good" : "text-signal-risk"}`}>
            {pctSigned(growth)}
          </p>
        </div>
        <div>
          <p className="text-ink-400">{d.careers.medianPay}</p>
          <p className="num mt-1 font-semibold text-ink-100">{formatMoney(occ.salaryP50)}</p>
        </div>
        <div>
          <p className="text-ink-400">{d.careers.trend}</p>
          <p className={`mt-1 font-semibold ${trendColor(occ.demandTrend)}`}>
            {trendLabel(occ.demandTrend, d.trendLabel)}
          </p>
        </div>
      </div>
    </Link>
  );
}
