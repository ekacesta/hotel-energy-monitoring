
import { useSCADAStore } from "../../store/useSCADAStore";
import type { FaultType } from "../../types";

const faultOptions: {
  id: FaultType;
  label: string;
  description: string;
}[] = [
  {
    id: "high-energy",
    label: "High Energy Consumption",
    description: "Simulates an increase in hotel energy demand.",
  },
  {
    id: "chiller-temperature",
    label: "Chiller High Temperature",
    description: "Raises chiller temperature to a critical level.",
  },
  {
    id: "pump-failure",
    label: "Water Pump Failure",
    description: "Simulates pump failure and stops water flow.",
  },
  {
    id: "low-water-level",
    label: "Low Water Tank Level",
    description: "Reduces water tank level to a critical level.",
  },
  {
    id: "abnormal-current",
    label: "Abnormal Electrical Current",
    description: "Raises MDP current above its critical threshold.",
  },
  {
    id: "equipment-offline",
    label: "Equipment Offline",
    description: "Simulates a selected equipment going offline.",
  },
];

export default function FaultInjectionPanel() {
  const equipment = useSCADAStore((state) => state.equipment);
  const activeFaults = useSCADAStore((state) => state.activeFaults);
  const offlineEquipmentId = useSCADAStore(
    (state) => state.offlineEquipmentId
  );

  const toggleFault = useSCADAStore((state) => state.toggleFault);
  const setOfflineEquipmentId = useSCADAStore(
    (state) => state.setOfflineEquipmentId
  );

  const isOfflineFaultActive = activeFaults.includes("equipment-offline");

  const selectableEquipment = equipment.filter(
    (item) => item.type !== "generator" || item.status !== "offline"
  );

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C30] p-5 shadow-lg">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold tracking-wide text-white">
            MANUAL FAULT INJECTION
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Simulate abnormal operating conditions.
          </p>
        </div>

        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold text-amber-400">
          {activeFaults.length} ACTIVE FAULT
          {activeFaults.length !== 1 ? "S" : ""}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {faultOptions.map((fault) => {
          const isActive = activeFaults.includes(fault.id);
          const needsEquipmentSelection =
            fault.id === "equipment-offline";

          const isDisabled =
            needsEquipmentSelection &&
            !offlineEquipmentId &&
            !isActive;

          return (
            <div
              key={fault.id}
              className={`rounded-lg border p-4 transition ${
                isActive
                  ? "border-red-500/50 bg-red-500/10"
                  : "border-slate-700 bg-[#0B1426]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xs font-semibold text-slate-100">
                    {fault.label}
                  </h3>

                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    {fault.description}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded px-2 py-1 text-[9px] font-bold ${
                    isActive
                      ? "bg-red-500/20 text-red-400"
                      : "bg-slate-700/70 text-slate-400"
                  }`}
                >
                  {isActive ? "ACTIVE" : "NORMAL"}
                </span>
              </div>

              {needsEquipmentSelection && (
                <div className="mt-3">
                  <label className="mb-1 block text-[10px] text-slate-400">
                    Select equipment
                  </label>

                  <select
                    value={offlineEquipmentId ?? ""}
                    onChange={(event) =>
                      setOfflineEquipmentId(
                        event.target.value || null
                      )
                    }
                    className="w-full rounded-md border border-slate-700 bg-[#111C30] px-3 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500"
                  >
                    <option value="">Choose equipment</option>

                    {selectableEquipment.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="button"
                disabled={isDisabled}
                onClick={() => toggleFault(fault.id)}
                className={`mt-4 w-full rounded-md px-3 py-2 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  isActive
                    ? "border border-red-500/40 bg-red-500/15 text-red-400 hover:bg-red-500/25"
                    : "border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
                }`}
              >
                {isActive ? "Deactivate Fault" : "Inject Fault"}
              </button>
            </div>
          );
        })}
      </div>

      {isOfflineFaultActive && (
        <p className="mt-4 text-[10px] text-amber-400">
          Offline simulation is active for{" "}
          {equipment.find((item) => item.id === offlineEquipmentId)?.name ??
            offlineEquipmentId}
          .
        </p>
      )}
    </section>
  );
}
