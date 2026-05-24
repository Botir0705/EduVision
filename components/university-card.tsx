import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import type { UniversityMatch } from "@/lib/university-matching";
import { getDict } from "@/lib/i18n";

const FLAGS: Record<string, string> = {
  US: "🇺🇸", GB: "🇬🇧", CA: "🇨🇦", DE: "🇩🇪", CH: "🇨🇭", FI: "🇫🇮",
  SG: "🇸🇬", CN: "🇨🇳", KR: "🇰🇷", RU: "🇷🇺", UZ: "🇺🇿",
};

const REACH_STYLES: Record<string, string> = {
  safety: "border-signal-good/30 bg-signal-good/5 text-signal-good",
  match: "border-accent/30 bg-accent/10 text-accent-glow",
  reach: "border-signal-warn/30 bg-signal-warn/5 text-signal-warn",
};

export default async function UniversityCard({
  match,
  highlightRationale = true,
}: {
  match: UniversityMatch;
  highlightRationale?: boolean;
}) {
  const d = await getDict();
  const u = match.university;
  const flag = FLAGS[u.countryCode] ?? "🌐";
  const totalAnnual = (u.tuitionInternational ?? 0) + (u.livingCost ?? 0);
  const reachLabel =
    match.reach === "safety"
      ? d.universities.reachSafety
      : match.reach === "match"
        ? d.universities.reachMatch
        : d.universities.reachReach;

  return (
    <Link
      href={`/universities/${u.slug}`}
      className="surface group relative block overflow-hidden p-6 transition-all hover:border-accent/30 hover:bg-ink-900/80"
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl transition-opacity group-hover:opacity-70"
        style={{ background: `${u.accentColor ?? "#7c5cff"}33`, opacity: 0.35 }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <span>{flag}</span>
            <span className="truncate">{u.city}, {u.country}</span>
            {u.globalRank && <span className="num">· #{u.globalRank}</span>}
          </div>
          <h3 className="mt-2 text-lg font-semibold text-ink-50 group-hover:text-white">
            {u.name}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-widest text-ink-500">
            <span>{u.shortName ?? u.name}</span>
            <span className={`rounded-full border px-2 py-0.5 ${REACH_STYLES[match.reach]}`}>
              {reachLabel}
            </span>
          </div>
        </div>
        <CompatibilityBadge score={match.compatibility} color={u.accentColor ?? "#7c5cff"} />
      </div>

      {highlightRationale && match.rationale && (
        <div className="mt-4 rounded-xl border border-accent/20 bg-accent/[0.04] p-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-accent-soft">
            {d.universities.whyMatch}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-200">{match.rationale}</p>
        </div>
      )}

      <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
        <Metric label={d.universities.programFit} value={match.programFit} suffix="" />
        <Metric label={d.universities.futureReadiness} value={u.futureReadinessScore ?? 0} suffix="" />
        <Metric label={d.universities.employability} value={`${u.employmentRate6mo ?? 0}%`} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/5 pt-4 text-xs">
        <div>
          <p className="text-ink-400">{d.universities.tuitionAnnual}</p>
          <p className="num mt-1 font-semibold text-ink-100">
            {formatMoney(u.tuitionInternational)}
          </p>
        </div>
        <div>
          <p className="text-ink-400">{d.universities.acceptanceRate}</p>
          <p className="num mt-1 font-semibold text-ink-100">{u.acceptanceRate ?? "—"}%</p>
        </div>
        <div>
          <p className="text-ink-400">{d.universities.medianSalary}</p>
          <p className="num mt-1 font-semibold text-ink-100">{formatMoney(u.medianStartingSalary)}</p>
        </div>
      </div>
    </Link>
  );
}

function CompatibilityBadge({ score, color }: { score: number; color: string }) {
  const stroke = 4;
  const size = 60;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s ease-out", filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </g>
      </svg>
      <span className="num absolute text-base font-semibold text-ink-50">{score}</span>
    </div>
  );
}

function Metric({ label, value, suffix = "" }: { label: string; value: number | string; suffix?: string }) {
  return (
    <div>
      <p className="text-ink-400">{label}</p>
      <p className="num mt-1 font-semibold text-ink-100">
        {value}
        {suffix}
      </p>
    </div>
  );
}
