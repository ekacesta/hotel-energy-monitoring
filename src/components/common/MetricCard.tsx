
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  description?: string;
  iconColor?: string;
}

export default function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  description,
  iconColor = "text-cyan-400",
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:border-cyan-500/50">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </p>

        <div className="rounded-lg bg-slate-800 p-2">
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          {value}
        </h2>

        <span className="text-sm text-slate-400">{unit}</span>
      </div>

      {description && (
        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
