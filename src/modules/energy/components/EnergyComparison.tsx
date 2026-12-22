
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useSCADAStore } from "../../../store/useSCADAStore";

export default function EnergyComparison() {
  const energy = useSCADAStore((state) => state.energySummary);

  const data = [
    {
      period: "Daily",
      consumption: energy.dailyConsumption,
    },
    {
      period: "Monthly",
      consumption: energy.monthlyConsumption,
    },
  ];

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5">
      <div className="mb-6">
        <h2 className="text-sm font-bold tracking-wider text-slate-200">
          ENERGY CONSUMPTION COMPARISON
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Daily and monthly energy consumption
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 20, left: 5, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#263449"
              vertical={false}
            />

            <XAxis
              dataKey="period"
              stroke="#94A3B8"
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="#94A3B8"
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0A1020",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#FFFFFF",
              }}
              formatter={(value) => [
                `${Number(value).toFixed(2)} kWh`,
                "Consumption",
              ]}
            />

            <Bar
              dataKey="consumption"
              fill="#06B6D4"
              radius={[6, 6, 0, 0]}
              maxBarSize={90}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

