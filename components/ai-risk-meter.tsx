import { gradeColor } from "@/lib/utils";

export default function AiRiskMeter({
  risk,
  grade,
  size = "md",
}: {
  risk: number;
  grade: "A" | "B" | "C" | "D" | "F";
  size?: "sm" | "md";
}) {
  const ticks = 20;
  const filled = Math.round((risk / 100) * ticks);
  return (
    <div className="flex items-center gap-3">
      <div className={`num font-mono font-semibold ${gradeColor(grade)} ${size === "sm" ? "text-sm" : "text-2xl"}`}>
        {grade}
      </div>
      <div className="flex h-3 flex-1 items-end gap-[2px]">
        {Array.from({ length: ticks }).map((_, i) => {
          const active = i < filled;
          const color =
            i < 6 ? "bg-signal-good" : i < 12 ? "bg-signal-warn" : "bg-signal-risk";
          return (
            <div
              key={i}
              className={`flex-1 rounded-sm transition-all ${active ? color : "bg-white/5"}`}
              style={{ height: `${30 + i * 3}%` }}
            />
          );
        })}
      </div>
      <span className="num text-xs text-ink-400 tabular-nums">{risk}%</span>
    </div>
  );
}
