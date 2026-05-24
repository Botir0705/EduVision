import { formatMoney } from "@/lib/utils";

export default function SalaryDistribution({
  p10,
  p50,
  p90,
  labels = { median: "median", tenth: "10th", ninetieth: "90th" },
}: {
  p10: number | null;
  p50: number | null;
  p90: number | null;
  labels?: { median: string; tenth: string; ninetieth: string };
}) {
  if (p10 == null || p50 == null || p90 == null) return null;
  const max = p90;
  const p10pct = (p10 / max) * 100;
  const p50pct = (p50 / max) * 100;

  return (
    <div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent/40 via-accent to-accent-glow"
          style={{ left: `${p10pct}%`, right: 0 }}
        />
        <div
          className="absolute top-1/2 h-3 w-[2px] -translate-y-1/2 bg-white"
          style={{ left: `${p50pct}%` }}
        />
      </div>
      <div className="num mt-2 flex justify-between text-xs text-ink-400">
        <span>
          {formatMoney(p10)}
          <span className="ml-1 text-[10px] opacity-70">{labels.tenth}</span>
        </span>
        <span className="font-semibold text-ink-100">
          {formatMoney(p50)}
          <span className="ml-1 text-[10px] font-normal text-ink-400">{labels.median}</span>
        </span>
        <span>
          {formatMoney(p90)}
          <span className="ml-1 text-[10px] opacity-70">{labels.ninetieth}</span>
        </span>
      </div>
    </div>
  );
}
