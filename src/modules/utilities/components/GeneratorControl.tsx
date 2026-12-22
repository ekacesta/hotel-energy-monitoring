
import { useSCADAStore } from "../../../store/useSCADAStore";
import type { Equipment } from "../../../types";

interface GeneratorControlProps {
  generator: Equipment;
}

export default function GeneratorControl({
  generator,
}: GeneratorControlProps) {
  const generatorRunning = useSCADAStore(
    (state) => state.generatorRunning
  );

  const setGeneratorRunning = useSCADAStore(
    (state) => state.setGeneratorRunning
  );

  const isOffline = generator.status === "offline";

  return (
    <div className="space-y-3">
      {/* OPERATIONAL INDICATOR */}
      <div className="flex items-center justify-between rounded-lg border border-slate-700/60 bg-[#0B1426] p-3">
        <div>
          <p className="text-[10px] text-slate-500">
            Operating Mode
          </p>

          <p
            className={`mt-1 text-sm font-bold ${
              generatorRunning
                ? "text-green-400"
                : "text-slate-400"
            }`}
          >
            {generatorRunning ? "RUNNING" : "STANDBY"}
          </p>
        </div>

        <span
          className={`h-3 w-3 rounded-full ${
            generatorRunning
              ? "bg-green-400 shadow-[0_0_10px_#22C55E]"
              : "bg-slate-500"
          }`}
        />
      </div>

      {/* GENERATOR CONTROL */}
      <button
        type="button"
        disabled={isOffline}
        onClick={() => setGeneratorRunning(!generatorRunning)}
        className={`w-full rounded-lg px-4 py-3 text-xs font-bold tracking-wider transition ${
          isOffline
            ? "cursor-not-allowed bg-slate-700 text-slate-500"
            : generatorRunning
              ? "border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20"
              : "border border-green-500/40 bg-green-500/10 text-green-400 hover:bg-green-500/20"
        }`}
      >
        {isOffline
          ? "GENERATOR OFFLINE"
          : generatorRunning
            ? "STOP GENERATOR"
            : "START GENERATOR"}
      </button>

      <p className="text-[10px] text-slate-500">
        Simulated generator control · Mock output: 75 kW
      </p>
    </div>
  );
}
