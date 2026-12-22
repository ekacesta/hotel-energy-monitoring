import type { EquipmentStatus } from "../../../types";

const legendItems: {
  status: EquipmentStatus;
  label: string;
  color: string;
}[] = [
  {
    status: "normal",
    label: "Normal",
    color: "bg-emerald-400",
  },
  {
    status: "warning",
    label: "Warning",
    color: "bg-amber-400",
  },
  {
    status: "critical",
    label: "Critical",
    color: "bg-red-500",
  },
  {
    status: "offline",
    label: "Offline",
    color: "bg-slate-500",
  },
];

export default function TwinLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {legendItems.map((item) => (
        <div key={item.status} className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${item.color}`}
          />
          <span className="text-xs text-slate-400">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}