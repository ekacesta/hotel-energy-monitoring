
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type { EnergyHistory } from "../../../types";

interface HistoricalChartProps {
  data: EnergyHistory[];
}

export default function HistoricalChart({
  data,
}: HistoricalChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
    power: item.power,
    energy: item.energy,
  }));

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4">
      <div className="mb-5">
        <h3 className="text-sm font-bold text-slate-100">
          Historical Energy Trend
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Power demand and accumulated energy consumption over time
        </p>
      </div>

      <div className="h-72 w-full">
        {chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No historical data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 15, left: 5, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 10 }}
                minTickGap={30}
              />

              <YAxis
                yAxisId="power"
                stroke="#22D3EE"
                tick={{ fill: "#94A3B8", fontSize: 10 }}
                label={{
                  value: "Power (kW)",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#22D3EE",
                  fontSize: 10,
                }}
              />

              <YAxis
                yAxisId="energy"
                orientation="right"
                stroke="#A78BFA"
                tick={{ fill: "#94A3B8", fontSize: 10 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1426",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#E2E8F0",
                }}
                labelStyle={{ color: "#94A3B8" }}
              />

              <Legend
                wrapperStyle={{
                  color: "#CBD5E1",
                  fontSize: "11px",
                }}
              />

              <Line
                yAxisId="power"
                type="monotone"
                dataKey="power"
                name="Power Demand (kW)"
                stroke="#22D3EE"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />

              <Line
                yAxisId="energy"
                type="monotone"
                dataKey="energy"
                name="Total Energy (kWh)"
                stroke="#A78BFA"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
