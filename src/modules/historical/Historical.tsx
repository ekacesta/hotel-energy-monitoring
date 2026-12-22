
import { useMemo, useState } from "react";
import { useSCADAStore } from "../../store/useSCADAStore";

import PeriodFilter, {
  type HistoricalPeriod,
} from "./components/PeriodFilter";
import HistoricalChart from "./components/HistoricalChart";
import EnergySummary from "./components/EnergySummary";
import EquipmentPerformance from "./components/EquipmentPerformance";
import AlarmTable from "./components/AlarmTable";

export default function Historical() {
  const [period, setPeriod] = useState<HistoricalPeriod>("24h");

  // Ambil data dari Zustand Store
  const history = useSCADAStore((state) => state.history);
  const energySummary = useSCADAStore((state) => state.energySummary);
  const equipment = useSCADAStore((state) => state.equipment);
  const alarmHistory = useSCADAStore(
    (state) => state.alarmHistory
  );

  // Filter data berdasarkan periode
  const filteredHistory = useMemo(() => {
    if (period === "all" || history.length === 0) {
      return history;
    }

    const latestTimestamp =
      history[history.length - 1].timestamp;

    const durations: Record<
      Exclude<HistoricalPeriod, "all">,
      number
    > = {
      "1h": 60 * 60 * 1000,
      "6h": 6 * 60 * 60 * 1000,
      "24h": 24 * 60 * 60 * 1000,
      "7d": 7 * 24 * 60 * 60 * 1000,
      "30d": 30 * 24 * 60 * 60 * 1000,
    };

    const cutoff = latestTimestamp - durations[period];

    return history.filter(
      (item) => item.timestamp >= cutoff
    );
  }, [history, period]);

  // Urutkan alarm dari kejadian terbaru.
  const sortedAlarmHistory = useMemo(() => {
    return [...alarmHistory].sort(
      (a, b) => b.timestamp - a.timestamp
    );
  }, [alarmHistory]);

  return (
    <main className="min-h-screen bg-[#080D1B] p-4 text-white md:p-6 lg:p-8">
      <div className="space-y-6">

        {/* PAGE HEADER */}
        <header>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Historical Data & Alarm
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Historical energy data, equipment performance, and alarm records.
          </p>
        </header>

        {/* ENERGY SUMMARY */}
        <EnergySummary energySummary={energySummary} />

        {/* HISTORICAL ENERGY CHART */}
        <section className="rounded-xl border border-slate-800 bg-[#111C32] p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">
                Energy Historical Trend
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Power demand and total energy consumption
              </p>
            </div>

            <PeriodFilter
              period={period}
              onPeriodChange={setPeriod}
            />
          </div>

          <HistoricalChart data={filteredHistory} />
        </section>

        {/* EQUIPMENT PERFORMANCE */}
        <EquipmentPerformance equipment={equipment} />

        {/* ALARM HISTORY */}
        <AlarmTable alarms={sortedAlarmHistory} />

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-2 border-t border-slate-800 pt-4 text-xs text-slate-500 sm:flex-row">
          <p>HOTEL SCADA MONITORING PLATFORM</p>
          <p>Historical Data · Frontend Simulation</p>
        </footer>

      </div>
    </main>
  );
}
