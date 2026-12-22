
interface TelemetryItemProps {
  label: string;
  value?: number;
  unit: string;
}

export default function TelemetryItem({
  label,
  value,
  unit,
}: TelemetryItemProps) {
  return (
    <div className="rounded-lg border border-slate-700/60 bg-[#0B1426] p-3">
      <p className="text-[10px] text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-lg font-bold text-slate-100">
        {value !== undefined ? value.toFixed(1) : "--"}

        <span className="ml-1 text-[10px] font-normal text-slate-400">
          {unit}
        </span>
      </p>
    </div>
  );
}
