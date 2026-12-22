
import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type {
  Equipment,
  EquipmentHistory,
  Telemetry,
} from "../../../types";

import { useSCADAStore } from "../../../store/useSCADAStore";

interface EquipmentPerformanceProps {
  equipment: Equipment[];
}

interface MetricOption {
  key: keyof Telemetry;
  label: string;
  unit: string;
}

const metricOptions: Record<string, MetricOption[]> = {
  mdp: [
    { key: "voltage", label: "Voltage", unit: "V" },
    { key: "current", label: "Current", unit: "A" },
    { key: "power", label: "Power", unit: "kW" },
  ],
  sdp: [
    { key: "voltage", label: "Voltage", unit: "V" },
    { key: "current", label: "Current", unit: "A" },
    { key: "power", label: "Power", unit: "kW" },
  ],
  "power-meter": [
    { key: "voltage", label: "Voltage", unit: "V" },
    { key: "current", label: "Current", unit: "A" },
    { key: "power", label: "Power", unit: "kW" },
  ],
  generator: [
    { key: "voltage", label: "Voltage", unit: "V" },
    { key: "frequency", label: "Frequency", unit: "Hz" },
    { key: "power", label: "Power Output", unit: "kW" },
  ],
  chiller: [
    { key: "temperature", label: "Temperature", unit: "°C" },
    { key: "pressure", label: "Pressure", unit: "bar" },
    { key: "power", label: "Power", unit: "kW" },
  ],
  "water-pump": [
    { key: "flow", label: "Flow Rate", unit: "m³/h" },
    { key: "pressure", label: "Pressure", unit: "bar" },
    { key: "frequency", label: "Frequency", unit: "Hz" },
  ],
  "water-tank": [
    { key: "waterLevel", label: "Water Level", unit: "%" },
    { key: "volume", label: "Water Volume", unit: "m³" },
  ],
  "cooling-tower": [
    { key: "temperature", label: "Temperature", unit: "°C" },
    { key: "power", label: "Power", unit: "kW" },
  ],
  hvac: [
    { key: "temperature", label: "Temperature", unit: "°C" },
    { key: "power", label: "Power", unit: "kW" },
  ],
};

const statusColors = {
  normal: "text-green-400",
  warning: "text-yellow-400",
  critical: "text-red-400",
  offline: "text-slate-400",
};

export default function EquipmentPerformance({
  equipment,
}: EquipmentPerformanceProps) {
  const equipmentHistory = useSCADAStore(
    (state) => state.equipmentHistory
  );

  const [selectedEquipmentId, setSelectedEquipmentId] = useState(
    equipment[0]?.id ?? ""
  );

  const selectedEquipment = equipment.find(
    (item) => item.id === selectedEquipmentId
  );

  const availableMetrics = selectedEquipment
    ? metricOptions[selectedEquipment.type] ?? []
    : [];

  const [selectedMetric, setSelectedMetric] = useState("power");

  const activeMetric = availableMetrics.find(
    (metric) => metric.key === selectedMetric
  ) ?? availableMetrics[0];

  const chartData = useMemo(() => {
    if (!selectedEquipment || !activeMetric) {
      return [];
    }

    return equipmentHistory
      .filter(
        (item: EquipmentHistory) =>
          item.equipmentId === selectedEquipment.id &&
          typeof item.telemetry[activeMetric.key] === "number"
      )
      .map((item) => ({
        timestamp: item.timestamp,
        time: new Date(item.timestamp).toLocaleTimeString(
          "id-ID",
          {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }
        ),
        value: item.telemetry[activeMetric.key] as number,
      }));
  }, [equipmentHistory, selectedEquipment, activeMetric]);

  const handleEquipmentChange = (id: string) => {
    setSelectedEquipmentId(id);

    const nextEquipment = equipment.find(
      (item) => item.id === id
    );

    const nextMetrics = nextEquipment
      ? metricOptions[nextEquipment.type] ?? []
      : [];

    setSelectedMetric(
      nextMetrics[0]?.key ?? "power"
    );
  };

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4">
      <div className="mb-5">
        <h3 className="text-sm font-bold text-slate-100">
          Equipment Performance Trend
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Historical telemetry trends for individual equipment
        </p>
      </div>

      {/* Equipment and Metric Selection */}
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="min-w-[180px] flex-1">
          <label className="mb-2 block text-xs text-slate-400">
            Select Equipment
          </label>

          <select
            value={selectedEquipmentId}
            onChange={(event) =>
              handleEquipmentChange(event.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-[#0B1426] px-3 py-2 text-sm text-white outline-none"
          >
            {equipment.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.id})
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[160px] flex-1">
          <label className="mb-2 block text-xs text-slate-400">
            Select Parameter
          </label>

          <select
            value={activeMetric?.key ?? ""}
            onChange={(event) =>
              setSelectedMetric(event.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-[#0B1426] px-3 py-2 text-sm text-white outline-none"
          >
            {availableMetrics.map((metric) => (
              <option key={metric.key} value={metric.key}>
                {metric.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Equipment Information */}
      {selectedEquipment && activeMetric && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-700/60 bg-[#0B1426] p-3">
            <div>
              <p className="text-xs text-slate-400">
                Current {activeMetric.label}
              </p>

              <p className="mt-1 text-xl font-bold text-white">
                {(
                  selectedEquipment.telemetry[activeMetric.key] ?? 0
                ).toFixed(1)}{" "}
                <span className="text-xs font-normal text-slate-400">
                  {activeMetric.unit}
                </span>
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-400">
                Equipment Status
              </p>

              <p
                className={`mt-1 text-xs font-bold uppercase ${
                  statusColors[selectedEquipment.status]
                }`}
              >
                {selectedEquipment.status}
              </p>
            </div>
          </div>

          {/* Historical Chart */}
          <div className="h-[280px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 5,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    stroke="#334155"
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="time"
                    stroke="#94A3B8"
                    tick={{ fontSize: 10 }}
                    minTickGap={30}
                  />

                  <YAxis
                    stroke="#94A3B8"
                    tick={{ fontSize: 10 }}
                    width={55}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1426",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                    formatter={(value) => [
                      `${Number(value).toFixed(2)} ${activeMetric.unit}`,
                      activeMetric.label,
                    ]}
                  />

                  <Line
                    type="monotone"
                    dataKey="value"
                    name={activeMetric.label}
                    stroke="#22D3EE"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: "#22D3EE",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-700">
                <p className="text-sm text-slate-400">
                  No historical data available
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Start the simulation to collect telemetry data.
                </p>
              </div>
            )}
          </div>

          <p className="mt-3 text-[10px] text-slate-500">
            Historical records: {chartData.length} data points
          </p>
        </>
      )}
    </section>
  );
}
