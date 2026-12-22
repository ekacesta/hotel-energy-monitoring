
import { useSCADAStore } from "../../store/useSCADAStore";

export default function SimulationControlPanel() {
  const isRunning = useSCADAStore(
    (state) => state.simulation.isRunning
  );

  const speed = useSCADAStore(
    (state) => state.simulation.speed
  );

  const startSimulation = useSCADAStore(
    (state) => state.startSimulation
  );

  const pauseSimulation = useSCADAStore(
    (state) => state.pauseSimulation
  );

  const resetSimulation = useSCADAStore(
    (state) => state.resetSimulation
  );

  const setSimulationSpeed = useSCADAStore(
    (state) => state.setSimulationSpeed
  );

  return (
    <section className="rounded-xl border border-slate-800 bg-[#111A2E] p-5">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">
            Simulation Control
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Manage the hotel SCADA data simulation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isRunning ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
            }`}
          />
          <span
            className={`text-xs font-semibold ${
              isRunning ? "text-emerald-400" : "text-slate-400"
            }`}
          >
            {isRunning ? "RUNNING" : "PAUSED"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={startSimulation}
          disabled={isRunning}
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Start
        </button>

        <button
          onClick={pauseSimulation}
          disabled={!isRunning}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Pause
        </button>

        <button
          onClick={resetSimulation}
          className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
        >
          Reset
        </button>

        <div className="ml-0 flex items-center gap-3 sm:ml-auto">
          <label
            htmlFor="simulation-speed"
            className="text-sm text-slate-400"
          >
            Speed
          </label>

          <select
            id="simulation-speed"
            value={speed}
            onChange={(event) =>
              setSimulationSpeed(Number(event.target.value))
            }
            className="rounded-lg border border-slate-700 bg-[#080D1B] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={3}>3x</option>
            <option value={5}>5x</option>
          </select>
        </div>
      </div>
    </section>
  );
}

