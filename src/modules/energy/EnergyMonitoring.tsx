
import { Radio, Gauge, GitBranch, Workflow, ChartLine } from "lucide-react";

import { useSCADAStore } from "../../store/useSCADAStore";

import StatusBadge from "../../components/common/StatusBadge";
import EnergyChart from "../../components/charts/EnergyChart";

import ElectricalSLD from "./components/ElectricalSLD";
import EnergyFlow from "./components/EnergyFlow";
import EnergyComparison from "./components/EnergyComparison";

export default function EnergyMonitoring() {
  const equipment = useSCADAStore((state) => state.equipment);

  const electricalPanels = equipment.filter((item) =>
    ["mdp", "sdp"].includes(item.type)
  );

  const formatNumber = (value: number) =>
    new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <main className="min-h-screen bg-[#080D1B] p-4 text-white md:p-6 lg:p-8">

      {/* HEADER */}
      <header className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <Radio className="h-5 w-5 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            ENERGY MANAGEMENT SYSTEM
          </span>
        </div>

        <h1 className="text-2xl font-bold md:text-3xl">
          Energy Monitoring
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Electrical distribution and energy consumption monitoring.
        </p>
      </header>

      {/* 1. MDP AND SDP MONITORING */}
      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <Gauge className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ELECTRICAL PANEL MONITORING
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {electricalPanels.map((panel) => (
            <div
              key={panel.id}
              className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {panel.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {panel.id} · {panel.location}
                  </p>
                </div>

                <StatusBadge status={panel.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  {
                    label: "Voltage",
                    value: panel.telemetry.voltage,
                    unit: "V",
                  },
                  {
                    label: "Current",
                    value: panel.telemetry.current,
                    unit: "A",
                  },
                  {
                    label: "Power",
                    value: panel.telemetry.power,
                    unit: "kW",
                  },
                  {
                    label: "Frequency",
                    value: panel.telemetry.frequency,
                    unit: "Hz",
                  },
                  {
                    label: "Energy",
                    value: panel.telemetry.energy,
                    unit: "kWh",
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-slate-700/60 bg-[#0A1020] p-3"
                  >
                    <p className="text-[11px] text-slate-400">
                      {metric.label}
                    </p>

                    <p className="mt-2 text-lg font-bold text-cyan-400">
                      {metric.value !== undefined
                        ? formatNumber(metric.value)
                        : "--"}
                    </p>

                    <p className="text-[10px] text-slate-500">
                      {metric.unit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ELECTRICAL SLD */}
      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ELECTRICAL SINGLE LINE DIAGRAM
          </h2>
        </div>

        <ElectricalSLD />
      </section>

      {/* 3. ENERGY FLOW */}
      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <Workflow className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ENERGY FLOW VISUALIZATION
          </h2>
        </div>

        <EnergyFlow />
      </section>

      {/* 4. ENERGY CONSUMPTION TREND */}
      <section className="mb-7">
        <div className="mb-4 flex items-center gap-2">
          <ChartLine className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ENERGY CONSUMPTION TREND
          </h2>
        </div>

        <EnergyChart />
      </section>

      {/* 5. ENERGY COMPARISON */}
      <section className="mb-7">
        <EnergyComparison />
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-800 pt-4 text-xs text-slate-500 sm:flex-row">
        <p>HOTEL SCADA MONITORING PLATFORM</p>
        <p>Energy Monitoring · Frontend Simulation</p>
      </footer>

    </main>
  );
}
