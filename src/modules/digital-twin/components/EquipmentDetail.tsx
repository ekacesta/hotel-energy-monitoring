
import type {
  Equipment,
  EquipmentStatus,
  Alarm,
} from "../../../types";

interface EquipmentDetailProps {
  equipment: Equipment;
  alarms: Alarm[];
  onClose: () => void;
}

const statusConfig: Record<
  EquipmentStatus,
  { label: string; color: string }
> = {
  normal: {
    label: "Normal",
    color: "text-emerald-400 bg-emerald-400/10",
  },
  warning: {
    label: "Warning",
    color: "text-amber-400 bg-amber-400/10",
  },
  critical: {
    label: "Critical",
    color: "text-red-400 bg-red-400/10",
  },
  offline: {
    label: "Offline",
    color: "text-slate-400 bg-slate-400/10",
  },
};

function formatValue(value: number | undefined, unit: string) {
  if (value === undefined) return "-";
  return `${value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })} ${unit}`;
}

export default function EquipmentDetail({
  equipment,
  alarms,
  onClose,
}: EquipmentDetailProps) {
  const telemetry = equipment.telemetry;
  const status = statusConfig[equipment.status];

  const equipmentAlarms = alarms.filter(
    (alarm) => alarm.equipmentId === equipment.id
  );

  const telemetryItems = [
    { label: "Voltage", value: formatValue(telemetry.voltage, "V") },
    { label: "Current", value: formatValue(telemetry.current, "A") },
    { label: "Power", value: formatValue(telemetry.power, "kW") },
    { label: "Energy", value: formatValue(telemetry.energy, "kWh") },
    { label: "Frequency", value: formatValue(telemetry.frequency, "Hz") },
    {
      label: "Power Factor",
      value: telemetry.powerFactor?.toFixed(2) ?? "-",
    },
    {
      label: "Temperature",
      value: formatValue(telemetry.temperature, "°C"),
    },
    { label: "Pressure", value: formatValue(telemetry.pressure, "bar") },
    { label: "Flow", value: formatValue(telemetry.flow, "m³/h") },
    {
      label: "Water Level",
      value: formatValue(telemetry.waterLevel, "%"),
    },
    { label: "Volume", value: formatValue(telemetry.volume, "m³") },
  ];

  const visibleTelemetry = telemetryItems.filter(
    (item) => item.value !== "-"
  );

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">
            Equipment Details
          </p>

          <h2 className="mt-1 text-lg font-bold text-white">
            {equipment.name}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {equipment.id} · {equipment.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}
          >
            {status.label}
          </span>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visibleTelemetry.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-slate-800 bg-slate-950/60 p-3"
          >
            <p className="text-xs text-slate-500">{item.label}</p>
            <p className="mt-2 text-base font-semibold text-cyan-300">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {equipmentAlarms.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-3 text-sm font-semibold text-white">
            Equipment Alarms
          </h3>

          <div className="space-y-2">
            {equipmentAlarms.map((alarm) => (
              <div
                key={alarm.id}
                className="rounded-lg border border-red-500/20 bg-red-500/5 p-3"
              >
                <p className="text-sm text-red-300">
                  {alarm.message}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {alarm.severity}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {equipmentAlarms.length === 0 && (
        <p className="mt-5 text-xs text-slate-500">
          No active alarms for this equipment.
        </p>
      )}
    </div>
  );
}
