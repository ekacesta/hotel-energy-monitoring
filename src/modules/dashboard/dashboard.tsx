
import {
  Zap,
  Activity,
  CalendarDays,
  TrendingUp,
  Radio,
} from "lucide-react";

import { useSCADAStore } from "../../store/useSCADAStore";

import MetricCard from "../../components/common/MetricCard";
import SimulationControlPanel from "../../components/common/SimulationControlPanel";
import EnergyChart from "../../components/charts/EnergyChart";
import FaultInjectionPanel from "../../components/common/FaultInjectionPanel";

import ElectricalMetrics from "./components/ElectricalMetrics";
import EquipmentStatus from "./components/EquipmentStatus";
import AlarmSummary from "./components/AlarmSummary";

export default function Dashboard() {
  const energySummary = useSCADAStore(
    (state) => state.energySummary
  );

  const formatNumber = (value: number) =>
    new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <main className="min-h-screen bg-[#080D1B] p-4 text-white md:p-6 lg:p-8">

      {/* HEADER */}
      <header className="mb-6 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Radio className="h-5 w-5 text-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              INDUSTRIAL MONITORING SYSTEM
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Main SCADA Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Hotel Energy & Utilities Monitoring Platform
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold text-emerald-400">
            SYSTEM ONLINE
          </span>
        </div>
      </header>

      {/* SIMULATION CONTROL */}
      <section className="mb-6">
        <SimulationControlPanel />

        <FaultInjectionPanel />
      </section>

      {/* ENERGY OVERVIEW */}
      <section className="mb-6">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ENERGY OVERVIEW
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Total Energy Consumption"
            value={formatNumber(energySummary.totalConsumption)}
            unit="kWh"
            icon={Zap}
            iconColor="text-cyan-400"
            description="Accumulated energy consumption"
          />

          <MetricCard
            title="Real-Time Power Demand"
            value={formatNumber(energySummary.powerDemand)}
            unit="kW"
            icon={Activity}
            iconColor="text-blue-400"
            description="Current hotel power demand"
          />

          <MetricCard
            title="Daily Consumption"
            value={formatNumber(energySummary.dailyConsumption)}
            unit="kWh"
            icon={CalendarDays}
            iconColor="text-purple-400"
            description="Today's energy consumption"
          />

          <MetricCard
            title="Monthly Consumption"
            value={formatNumber(energySummary.monthlyConsumption)}
            unit="kWh"
            icon={TrendingUp}
            iconColor="text-emerald-400"
            description="Monthly energy consumption"
          />
        </div>
      </section>

      {/* ELECTRICAL METRICS */}
      <section className="mb-6">
        <div className="mb-4 flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-slate-300">
            ELECTRICAL PARAMETERS
          </h2>
        </div>

        <ElectricalMetrics />
      </section>

      {/* CHART AND EQUIPMENT */}
      <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <EnergyChart />
        <EquipmentStatus />
      </section>

      {/* ACTIVE ALARMS */}
      <section className="mb-6">
        <AlarmSummary />
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-800 pt-4 text-xs text-slate-500 sm:flex-row">
        <p>HOTEL SCADA MONITORING PLATFORM</p>
        <p>Prototype · Frontend Simulation</p>
      </footer>

    </main>
  );
}
