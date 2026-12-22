
import type { EnergySummary as EnergySummaryType } from "../../../types";

interface EnergySummaryProps {
  energySummary: EnergySummaryType;
}

export default function EnergySummary({
  energySummary,
}: EnergySummaryProps) {
  const metrics = [
    {
      label: "Total Energy Consumption",
      value: energySummary.totalConsumption,
      unit: "kWh",
      color: "text-cyan-400",
    },
    {
      label: "Daily Consumption",
      value: energySummary.dailyConsumption,
      unit: "kWh",
      color: "text-green-400",
    },
    {
      label: "Monthly Consumption",
      value: energySummary.monthlyConsumption,
      unit: "kWh",
      color: "text-purple-400",
    },
    {
      label: "Current Power Demand",
      value: energySummary.powerDemand,
      unit: "kW",
      color: "text-yellow-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4"
        >
          <p className="text-xs text-slate-400">
            {metric.label}
          </p>

          <p className={`mt-3 text-2xl font-bold ${metric.color}`}>
            {metric.value.toLocaleString("en-US", {
              maximumFractionDigits: 2,
            })}

            <span className="ml-2 text-xs font-normal text-slate-400">
              {metric.unit}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
