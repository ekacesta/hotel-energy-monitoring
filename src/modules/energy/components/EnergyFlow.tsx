
import { useSCADAStore } from "../../../store/useSCADAStore";
import type { EquipmentStatus } from "../../../types";

const statusColors: Record<EquipmentStatus, string> = {
  normal: "#22C55E",
  warning: "#F59E0B",
  critical: "#EF4444",
  offline: "#64748B",
};

function FlowNode({
  title,
  subtitle,
  value,
  status,
}: {
  title: string;
  subtitle: string;
  value?: string;
  status?: EquipmentStatus;
}) {
  const color = status ? statusColors[status] : "#06B6D4";

  return (
    <div
      className="min-w-[125px] flex-1 rounded-lg border bg-[#111C32] p-3 text-center"
      style={{ borderColor: `${color}66` }}
    >
      <div
        className="mx-auto mb-2 h-2 w-2 rounded-full"
        style={{ backgroundColor: color }}
      />

      <p className="text-xs font-bold text-slate-200">{title}</p>
      <p className="mt-1 text-[10px] text-slate-500">{subtitle}</p>

      {value && (
        <p
          className="mt-2 text-sm font-bold"
          style={{ color }}
        >
          {value}
        </p>
      )}
    </div>
  );
}

function FlowConnector() {
  return (
    <div className="flex min-w-[28px] items-center justify-center text-cyan-400">
      <div className="h-px w-full bg-cyan-500/60" />
      <span className="-ml-1 text-sm">›</span>
    </div>
  );
}

export default function EnergyFlow() {
  const equipment = useSCADAStore((state) => state.equipment);
  const energySummary = useSCADAStore((state) => state.energySummary);

  const getEquipment = (id: string) =>
    equipment.find((item) => item.id === id);

  const mdp = getEquipment("MDP-01");
  const sdp = getEquipment("SDP-01");

  const loads = [
    getEquipment("CH-01"),
    getEquipment("WP-01"),
    getEquipment("CT-01"),
    getEquipment("HVAC-01"),
  ].filter((item) => item !== undefined);

  const totalLoad = loads.reduce(
    (total, item) => total + (item.telemetry.power ?? 0),
    0
  );

  const maxPower = Math.max(
    100,
    ...loads.map((item) => item.telemetry.power ?? 0)
  );

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4 md:p-6">
      {/* HEADER */}
      <div className="mb-5">
        <h2 className="text-sm font-bold tracking-wider text-slate-200">
          ENERGY FLOW VISUALIZATION
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Real-time electrical load distribution
        </p>
      </div>

      {/* TOTAL POWER */}
      <div className="mb-5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
        <p className="text-xs text-slate-400">
          Total Hotel Power Demand
        </p>

        <div className="mt-1 flex items-end gap-2">
          <span className="text-3xl font-bold text-cyan-400">
            {energySummary.powerDemand.toFixed(1)}
          </span>
          <span className="mb-1 text-sm text-slate-400">kW</span>
        </div>
      </div>

      {/* ELECTRICAL POWER FLOW */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-wider text-slate-300">
            ELECTRICAL POWER FLOW
          </h3>
          <span className="text-[10px] text-cyan-400">
            Distribution path
          </span>
        </div>

        <div className="flex flex-col items-stretch gap-2 xl:flex-row xl:items-center">
          <FlowNode
            title="UTILITY / PLN"
            subtitle="Main source"
          />

          <FlowConnector />

          <FlowNode
            title="ATS"
            subtitle="Source selector"
          />

          <FlowConnector />

          <FlowNode
            title="MDP-01"
            subtitle="Main panel"
            value={`${mdp?.telemetry.power?.toFixed(1) ?? "--"} kW`}
            status={mdp?.status}
          />

          <FlowConnector />

          <FlowNode
            title="SDP-01"
            subtitle="Sub panel"
            value={`${sdp?.telemetry.power?.toFixed(1) ?? "--"} kW`}
            status={sdp?.status}
          />
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
          <span className="h-px w-8 bg-cyan-500/60" />
          <span>Outgoing feeders to electrical loads</span>
          <span className="h-px w-8 bg-cyan-500/60" />
        </div>
      </div>

      {/* LOAD DISTRIBUTION */}
      <div className="border-t border-slate-700 pt-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-300">
              REAL-TIME LOAD DISTRIBUTION
            </h3>
            <p className="mt-1 text-[10px] text-slate-500">
              Individual equipment power consumption
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] text-slate-500">
              Combined equipment load
            </p>
            <p className="text-lg font-bold text-cyan-400">
              {totalLoad.toFixed(1)} kW
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {loads.map((item) => {
            const power = item.telemetry.power ?? 0;
            const percentage = (power / maxPower) * 100;
            const color = statusColors[item.status];

            return (
              <div key={item.id}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-200">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {item.id}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-200">
                      {power.toFixed(1)} kW
                    </p>
                    <p
                      className="text-[10px] capitalize"
                      style={{ color }}
                    >
                      {item.status}
                    </p>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-slate-700 pt-3">
        <p className="text-[10px] text-slate-500">
          Data sourced from centralized SCADA simulation.
        </p>

        <p className="text-[10px] text-cyan-400">
          Live telemetry
        </p>
      </div>
    </section>
  );
}
