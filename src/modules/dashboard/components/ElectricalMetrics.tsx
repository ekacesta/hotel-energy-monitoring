
import { Activity, Gauge, Zap } from "lucide-react";
import { useSCADAStore } from "../../../store/useSCADAStore";

export default function ElectricalMetrics() {
  const voltage = useSCADAStore(
    (state) => state.electricalMetrics.voltage
  );

  const current = useSCADAStore(
    (state) => state.electricalMetrics.current
  );

  const powerFactor = useSCADAStore(
    (state) => state.electricalMetrics.powerFactor
  );

  const metrics = [
    {
      label: "VOLTAGE",
      value: voltage.toFixed(1),
      unit: "V",
      icon: Zap,
      color: "text-cyan-400",
    },
    {
      label: "CURRENT",
      value: current.toFixed(1),
      unit: "A",
      icon: Activity,
      color: "text-blue-400",
    },
    {
      label: "POWER FACTOR",
      value: powerFactor.toFixed(2),
      unit: "PF",
      icon: Gauge,
      color: "text-purple-400",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                {metric.label}
              </p>

              <Icon className={`h-5 w-5 ${metric.color}`} />
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {metric.value}
              </span>

              <span className="text-xs text-slate-400">
                {metric.unit}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
