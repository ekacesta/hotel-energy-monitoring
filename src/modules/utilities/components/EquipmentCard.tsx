
import type { ReactNode } from "react";

import type { Equipment, EquipmentStatus } from "../../../types";
import StatusBadge from "../../../components/common/StatusBadge";

const statusColors: Record<EquipmentStatus, string> = {
  normal: "#22C55E",
  warning: "#F59E0B",
  critical: "#EF4444",
  offline: "#64748B",
};

interface EquipmentCardProps {
  equipment: Equipment;
  title: string;
  description: string;
  children: ReactNode;
}

export default function EquipmentCard({
  equipment,
  title,
  description,
  children,
}: EquipmentCardProps) {
  const color = statusColors[equipment.status];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-700/70 bg-[#111C32]">
      {/* CARD HEADER */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-700/70 p-4">
        <div>
          <p className="text-sm font-bold text-slate-100">
            {title}
          </p>

          <p className="mt-1 text-[10px] text-slate-500">
            {equipment.id} · {equipment.location}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <StatusBadge status={equipment.status} />
      </div>

      {/* CARD CONTENT */}
      <div className="p-4">
        {children}
      </div>

      {/* CARD FOOTER */}
      <div className="flex items-center justify-between border-t border-slate-700/60 px-4 py-3">
        <span className="text-[10px] text-slate-500">
          Equipment Status
        </span>

        <span
          className="flex items-center gap-2 text-[10px] font-semibold uppercase"
          style={{ color }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: color }}
          />

          {equipment.status}
        </span>
      </div>
    </section>
  );
}
