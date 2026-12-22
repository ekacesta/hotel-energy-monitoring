
interface WaterTankGaugeProps {
  level?: number;
}

export default function WaterTankGauge({
  level,
}: WaterTankGaugeProps) {
  const percentage = Math.max(0, Math.min(level ?? 0, 100));

  const color =
    percentage < 20
      ? "#EF4444"
      : percentage < 40
        ? "#F59E0B"
        : "#06B6D4";

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-slate-700/60 bg-[#0B1426] p-4">
      <div className="relative h-32 w-24 overflow-hidden rounded-b-2xl rounded-t-lg border-2 border-slate-500/70 bg-slate-900">
        <div
          className="absolute bottom-0 left-0 w-full transition-all duration-700"
          style={{
            height: `${percentage}%`,
            backgroundColor: color,
            opacity: 0.8,
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-white drop-shadow">
            {percentage.toFixed(1)}%
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Tank Water Level
      </p>
    </div>
  );
}
