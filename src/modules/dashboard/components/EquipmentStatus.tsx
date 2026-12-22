
import { Server } from "lucide-react";
import { useSCADAStore } from "../../../store/useSCADAStore";
import StatusBadge from "../../../components/common/StatusBadge";

export default function EquipmentStatus() {
  const equipment = useSCADAStore(
    (state) => state.equipment
  );

  const counts = {
    normal: equipment.filter((item) => item.status === "normal").length,
    warning: equipment.filter((item) => item.status === "warning").length,
    critical: equipment.filter((item) => item.status === "critical").length,
    offline: equipment.filter((item) => item.status === "offline").length,
  };

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">
            EQUIPMENT STATUS
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Equipment operational overview
          </p>
        </div>

        <Server className="h-5 w-5 text-cyan-400" />
      </div>

      <div className="mb-5 flex h-2 overflow-hidden rounded-full bg-slate-800">
        {equipment.length > 0 && (
          <>
            <div
              className="bg-emerald-500"
              style={{ width: `${(counts.normal / equipment.length) * 100}%` }}
            />
            <div
              className="bg-amber-400"
              style={{ width: `${(counts.warning / equipment.length) * 100}%` }}
            />
            <div
              className="bg-red-500"
              style={{ width: `${(counts.critical / equipment.length) * 100}%` }}
            />
            <div
              className="bg-slate-500"
              style={{ width: `${(counts.offline / equipment.length) * 100}%` }}
            />
          </>
        )}
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className="rounded-lg bg-[#0B1425] p-3">
            <p className="text-xs capitalize text-slate-400">
              {status}
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {count}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {equipment.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 last:border-0"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-200">
                {item.name}
              </p>
              <p className="text-xs text-slate-500">
                {item.id} · {item.location}
              </p>
            </div>

            <StatusBadge status={item.status} />
          </div>
        ))}
      </div>
    </section>
  );
}
