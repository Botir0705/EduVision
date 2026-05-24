export default function FutureReadinessRing({
  overall,
  direction,
  resilience,
  skill,
  label = "Future readiness",
  size = 240,
}: {
  overall: number;
  direction: number;
  resilience: number;
  skill: number;
  label?: string;
  size?: number;
}) {
  const stroke = 14;
  const center = size / 2;

  const rings = [
    { label: "Direction", value: direction, r: center - stroke * 0.7, color: "#7c5cff" },
    { label: "Resilience", value: resilience, r: center - stroke * 1.85, color: "#3ddc97" },
    { label: "Skill", value: skill, r: center - stroke * 3.0, color: "#ffb454" },
  ];

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {rings.map((ring) => {
          const c = 2 * Math.PI * ring.r;
          const offset = c * (1 - ring.value / 100);
          return (
            <g key={ring.label} transform={`rotate(-90 ${center} ${center})`}>
              <circle
                cx={center}
                cy={center}
                r={ring.r}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={stroke}
              />
              <circle
                cx={center}
                cy={center}
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 1.2s ease-out", filter: `drop-shadow(0 0 12px ${ring.color}55)` }}
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="num text-5xl font-semibold tracking-tight text-ink-50">{overall}</p>
        <p className="text-xs uppercase tracking-widest text-ink-400">{label}</p>
      </div>
    </div>
  );
}
