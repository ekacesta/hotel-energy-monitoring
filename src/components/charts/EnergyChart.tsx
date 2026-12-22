
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useSCADAStore } from "../../store/useSCADAStore";

export default function EnergyChart() {
  const history = useSCADAStore((state) => state.history);

  const chartData = history.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString(
      "id-ID",
      { hour: "2-digit", minute: "2-digit" }
    ),
    energy: item.energy,
  }));

  return (
    <div className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">
            CUMULATIVE ENERGY CONSUMPTION
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Accumulated energy readings (kWh)
          </p>
        </div>

        <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400">
          LIVE
        </span>
      </div>

      <div className="h-[260px] w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient
                  id="energyGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#06B6D4"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="#06B6D4"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#26364F"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#718096"
                tick={{ fill: "#94A3B8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="#718096"
                tick={{ fill: "#94A3B8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1425",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Area
                type="monotone"
                dataKey="energy"
                name="Energy"
                stroke="#06B6D4"
                strokeWidth={2}
                fill="url(#energyGradient)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No historical data available
          </div>
        )}
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Total accumulated energy consumption (kWh)
      </p>
    </div>
  );
}
