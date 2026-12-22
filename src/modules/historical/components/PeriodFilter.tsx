
export type HistoricalPeriod =
  | "1h"
  | "6h"
  | "24h"
  | "7d"
  | "30d"
  | "all";

interface PeriodFilterProps {
  period: HistoricalPeriod;
  onPeriodChange: (period: HistoricalPeriod) => void;
}

const periods: {
  label: string;
  value: HistoricalPeriod;
}[] = [
  { label: "1 Hour", value: "1h" },
  { label: "6 Hours", value: "6h" },
  { label: "24 Hours", value: "24h" },
  { label: "7 Days", value: "7d" },
  { label: "30 Days", value: "30d" },
  { label: "All Data", value: "all" },
];

export default function PeriodFilter({
  period,
  onPeriodChange,
}: PeriodFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {periods.map((item) => {
        const isActive = period === item.value;

        return (
          <button
            key={item.value}
            onClick={() => onPeriodChange(item.value)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              isActive
                ? "border-cyan-400 bg-cyan-500/15 text-cyan-400"
                : "border-slate-700 bg-[#0B1426] text-slate-400 hover:border-cyan-500/50 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
