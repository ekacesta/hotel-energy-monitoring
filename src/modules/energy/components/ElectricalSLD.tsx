
import { useSCADAStore } from "../../../store/useSCADAStore";
import type { Equipment, EquipmentStatus } from "../../../types";

const statusColors: Record<EquipmentStatus, string> = {
  normal: "#22C55E",
  warning: "#F59E0B",
  critical: "#EF4444",
  offline: "#64748B",
};

function getWorstStatus(
  equipment: (Equipment | undefined)[]
): EquipmentStatus {
  const statuses = equipment
    .filter((item): item is Equipment => item !== undefined)
    .map((item) => item.status);

  if (statuses.includes("offline")) return "offline";
  if (statuses.includes("critical")) return "critical";
  if (statuses.includes("warning")) return "warning";

  return "normal";
}

function EquipmentLabel({
  x,
  y,
  equipment,
}: {
  x: number;
  y: number;
  equipment?: Equipment;
}) {
  const status = equipment?.status ?? "offline";
  const color = statusColors[status];

  return (
    <g>
      <circle cx={x} cy={y} r="5" fill={color} />

      <text
        x={x}
        y={y + 22}
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="11"
        fontWeight="bold"
      >
        {equipment?.name ?? "Unknown"}
      </text>

      <text
        x={x}
        y={y + 37}
        textAnchor="middle"
        fill={color}
        fontSize="10"
        fontWeight="bold"
      >
        {status.toUpperCase()}
      </text>

      <text
        x={x}
        y={y + 52}
        textAnchor="middle"
        fill="#94A3B8"
        fontSize="10"
      >
        {equipment?.telemetry.power !== undefined
          ? `${equipment.telemetry.power.toFixed(1)} kW`
          : "--"}
      </text>
    </g>
  );
}

function Feeder({
  x,
  number,
  title,
  equipment,
  power,
}: {
  x: number;
  number: number;
  title: string;
  equipment: (Equipment | undefined)[];
  power: number;
}) {
  const status = getWorstStatus(equipment);
  const color = statusColors[status];

  return (
    <g>
      {/* Feeder from MDP busbar */}
      <path
        d={`M${x} 330 V390`}
        stroke={color}
        strokeWidth="2.5"
      />

      {/* MCCB */}
      <rect
        x={x - 13}
        y="390"
        width="26"
        height="30"
        rx="3"
        fill="#0A1020"
        stroke={color}
        strokeWidth="1.8"
      />

      <path
        d={`M${x - 8} 415 L${x + 8} 395`}
        stroke={color}
        strokeWidth="2"
      />

      {/* Feeder output */}
      <path
        d={`M${x} 420 V450`}
        stroke={color}
        strokeWidth="2"
      />

      <circle cx={x} cy="450" r="4" fill={color} />

      <text
        x={x}
        y="372"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="11"
        fontWeight="bold"
      >
        F{number}
      </text>

      <text
        x={x}
        y="466"
        textAnchor="middle"
        fill="#22D3EE"
        fontSize="11"
        fontWeight="bold"
      >
        {title}
      </text>

      <text
        x={x}
        y="482"
        textAnchor="middle"
        fill={color}
        fontSize="10"
        fontWeight="bold"
      >
        {status.toUpperCase()}
      </text>

      <text
        x={x}
        y="498"
        textAnchor="middle"
        fill="#94A3B8"
        fontSize="10"
      >
        {power.toFixed(1)} kW
      </text>

      {/* Connected equipment */}
      {equipment.map((item, index) => (
        <EquipmentLabel
          key={item?.id ?? index}
          x={x}
          y={520 + index * 57}
          equipment={item}
        />
      ))}
    </g>
  );
}

export default function ElectricalSLD() {
  const equipment = useSCADAStore((state) => state.equipment);

  const getEquipment = (id: string) =>
    equipment.find((item) => item.id === id);

  const mdp = getEquipment("MDP-01");
  const sdp = getEquipment("SDP-01");
  const generator = getEquipment("GEN-01");

  const chiller = getEquipment("CH-01");
  const pump = getEquipment("WP-01");
  const coolingTower = getEquipment("CT-01");
  const hvac = getEquipment("HVAC-01");

  const mdpColor = statusColors[mdp?.status ?? "offline"];
  const generatorColor = statusColors[generator?.status ?? "offline"];

  const feeder1Power = sdp?.telemetry.power ?? 0;

  const feeder2Power =
    (chiller?.telemetry.power ?? 0) +
    (hvac?.telemetry.power ?? 0);

  const feeder3Power = pump?.telemetry.power ?? 0;
  const feeder4Power = coolingTower?.telemetry.power ?? 0;

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4 md:p-6">
      {/* HEADER */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold tracking-wider text-slate-200">
            ELECTRICAL SINGLE LINE DIAGRAM
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Hotel Main Distribution System · 4 Outgoing Feeders
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-[10px]">
          {Object.entries(statusColors).map(([status, color]) => (
            <div key={status} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="capitalize text-slate-400">
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SLD DRAWING */}
      <div className="overflow-x-auto rounded-lg border border-slate-700/50 bg-[#080D1B] p-3">
        <svg
          viewBox="0 0 1040 680"
          className="w-full min-w-[850px]"
          role="img"
          aria-label="Hotel electrical single line diagram with PLN, generator, ATS, MDP and four outgoing feeders"
        >
          <defs>
            <pattern
              id="sld-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20 0H0V20"
                fill="none"
                stroke="#1E293B"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>

          <rect
            width="1040"
            height="680"
            fill="url(#sld-grid)"
          />

          {/* PLN SOURCE */}
          <text
            x="780"
            y="25"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="12"
            fontWeight="bold"
          >
            UTILITY / PLN
          </text>

          <text
            x="780"
            y="41"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10"
          >
            MAIN POWER SOURCE
          </text>

          <path
            d="M780 48 V75"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          {/* TRANSFORMER */}
          <circle
            cx="780"
            cy="94"
            r="15"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          <circle
            cx="780"
            cy="124"
            r="15"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          <text
            x="810"
            y="105"
            fill="#CBD5E1"
            fontSize="11"
            fontWeight="bold"
          >
            TR-01
          </text>

          <text
            x="810"
            y="119"
            fill="#64748B"
            fontSize="10"
          >
            Transformer
          </text>

          {/* PLN TO ATS */}
          <path
            d="M780 139 V170 H590"
            stroke="#22D3EE"
            strokeWidth="2"
            fill="none"
          />

          {/* GENERATOR */}
          <text
            x="260"
            y="25"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="12"
            fontWeight="bold"
          >
            GENERATOR SET
          </text>

          <text
            x="260"
            y="41"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10"
          >
            BACKUP POWER SOURCE
          </text>

          <circle
            cx="260"
            cy="105"
            r="29"
            fill="#0A1020"
            stroke={generatorColor}
            strokeWidth="2"
          />

          <text
            x="260"
            y="109"
            textAnchor="middle"
            fill={generatorColor}
            fontSize="12"
            fontWeight="bold"
          >
            G
          </text>

          <circle
            cx="315"
            cy="91"
            r="4"
            fill={generatorColor}
          />

          <text
            x="260"
            y="151"
            textAnchor="middle"
            fill={generatorColor}
            fontSize="11"
            fontWeight="bold"
          >
            GEN-01
          </text>

          <text
            x="260"
            y="166"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10"
          >
            {generator?.status?.toUpperCase() ?? "UNKNOWN"}
          </text>

          {/* GENERATOR FEEDER */}
          <path
            d="M260 134 V170 H340"
            stroke={generatorColor}
            strokeWidth="2"
            fill="none"
          />

          {/* GENERATOR BREAKER */}
          <rect
            x="340"
            y="158"
            width="30"
            height="24"
            fill="#0A1020"
            stroke={generatorColor}
            strokeWidth="1.5"
          />

          <path
            d="M345 178 L365 162"
            stroke={generatorColor}
            strokeWidth="2"
          />

          <text
            x="355"
            y="151"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="9"
          >
            GCB
          </text>

          <path
            d="M370 170 H450"
            stroke={generatorColor}
            strokeWidth="2"
            fill="none"
          />

          {/* ATS */}
          <rect
            x="450"
            y="145"
            width="140"
            height="75"
            rx="6"
            fill="#14263B"
            stroke="#A78BFA"
            strokeWidth="1.8"
          />

          <text
            x="520"
            y="169"
            textAnchor="middle"
            fill="#C4B5FD"
            fontSize="13"
            fontWeight="bold"
          >
            ATS
          </text>

          <text
            x="520"
            y="185"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="10"
          >
            AUTOMATIC TRANSFER
          </text>

          <text
            x="520"
            y="199"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="10"
          >
            SWITCH
          </text>

          <circle
            cx="465"
            cy="157"
            r="3"
            fill={generatorColor}
          />

          <circle
            cx="575"
            cy="157"
            r="3"
            fill="#22D3EE"
          />

          {/* ATS OUTPUT */}
          <path
            d="M520 220 V240"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          {/* MAIN ACB */}
          <rect
            x="505"
            y="240"
            width="30"
            height="28"
            fill="#0A1020"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />

          <path
            d="M510 263 L530 245"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          <text
            x="545"
            y="251"
            fill="#CBD5E1"
            fontSize="11"
            fontWeight="bold"
          >
            MAIN ACB
          </text>

          <path
            d="M520 268 V280"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          {/* POWER METER */}
          <circle
            cx="520"
            cy="292"
            r="12"
            fill="#0A1020"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />

          <text
            x="520"
            y="296"
            textAnchor="middle"
            fill="#22D3EE"
            fontSize="9"
            fontWeight="bold"
          >
            M
          </text>

          <text
            x="545"
            y="296"
            fill="#CBD5E1"
            fontSize="10"
          >
            POWER METER
          </text>

          <path
            d="M520 304 V330"
            stroke="#22D3EE"
            strokeWidth="2"
          />

          {/* MDP MAIN BUSBAR */}
          <path
            d="M100 330 H940"
            stroke={mdpColor}
            strokeWidth="6"
          />

          <rect
            x="445"
            y="339"
            width="150"
            height="38"
            rx="5"
            fill="#123047"
            stroke={mdpColor}
          />

          <text
            x="520"
            y="355"
            textAnchor="middle"
            fill={mdpColor}
            fontSize="12"
            fontWeight="bold"
          >
            MDP-01
          </text>

          <text
            x="520"
            y="369"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="9"
          >
            MAIN DISTRIBUTION PANEL
          </text>

          <circle
            cx="610"
            cy="358"
            r="5"
            fill={mdpColor}
          />

          {/* BUSBAR LABEL */}
          <text
            x="520"
            y="315"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10"
          >
            MAIN BUSBAR
          </text>

          {/* FOUR OUTGOING FEEDERS */}
          <Feeder
            x={160}
            number={1}
            title="FEEDER 1"
            equipment={[sdp]}
            power={feeder1Power}
          />

          <Feeder
            x={400}
            number={2}
            title="FEEDER 2"
            equipment={[chiller, hvac]}
            power={feeder2Power}
          />

          <Feeder
            x={640}
            number={3}
            title="FEEDER 3"
            equipment={[pump]}
            power={feeder3Power}
          />

          <Feeder
            x={880}
            number={4}
            title="FEEDER 4"
            equipment={[coolingTower]}
            power={feeder4Power}
          />
        </svg>
      </div>

      {/* FOOTER */}
      <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-slate-700 pt-3">
        <p className="text-[10px] text-slate-500">
          Conceptual SLD · Four outgoing feeders
        </p>

        <p className="text-[10px] text-cyan-400">
          Live equipment status · SCADA simulation
        </p>
      </div>
    </section>
  );
}
