
import type { EquipmentStatus } from "../../types";

interface StatusBadgeProps {
  status: EquipmentStatus;
}

const statusStyles: Record<EquipmentStatus, string> = {
  normal: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  critical: "bg-red-500/15 text-red-400 border-red-500/30",
  offline: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
