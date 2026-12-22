
import { useSCADAStore } from "../../store/useSCADAStore";
import type { Equipment } from "../../types";

import EquipmentCard from "./components/EquipmentCard";
import TelemetryItem from "./components/TelemetryItem";
import WaterTankGauge from "./components/WaterTankGauge";
import GeneratorControl from "./components/GeneratorControl";

// ==========================================
// UTILITIES MONITORING PAGE
// ==========================================

export default function UtilitiesMonitoring() {
  const equipment = useSCADAStore((state) => state.equipment);

  const getEquipment = (id: string) =>
    equipment.find((item) => item.id === id);

  const chiller = getEquipment("CH-01");
  const pump = getEquipment("WP-01");
  const tank = getEquipment("WT-01");
  const coolingTower = getEquipment("CT-01");
  const generator = getEquipment("GEN-01");
  const hvac = getEquipment("HVAC-01");

  const monitoredEquipment = [
    chiller,
    pump,
    tank,
    coolingTower,
    generator,
    hvac,
  ].filter((item): item is Equipment => item !== undefined);

  const onlineCount = monitoredEquipment.filter(
    (item) => item.status !== "offline"
  ).length;

  const criticalCount = monitoredEquipment.filter(
    (item) => item.status === "critical"
  ).length;

  return (
    <main className="min-h-screen space-y-6 bg-[#080D1B] p-4 text-slate-200 md:p-6 lg:p-8">
      {/* HEADER */}
      <header>
        <h1 className="text-xl font-bold tracking-wide">
          UTILITIES MONITORING
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Real-time monitoring of hotel utilities equipment
        </p>
      </header>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4">
          <p className="text-xs text-slate-400">Total Equipment</p>
          <p className="mt-2 text-2xl font-bold text-cyan-400">
            {monitoredEquipment.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4">
          <p className="text-xs text-slate-400">Equipment Available</p>
          <p className="mt-2 text-2xl font-bold text-green-400">
            {onlineCount}
            <span className="ml-2 text-sm font-normal text-slate-400">
              / {monitoredEquipment.length}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-700/70 bg-[#111C32] p-4">
          <p className="text-xs text-slate-400">Critical Equipment</p>
          <p className="mt-2 text-2xl font-bold text-red-400">
            {criticalCount}
          </p>
        </div>
      </div>

      {/* EQUIPMENT TELEMETRY */}
      <section>
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wider">
            EQUIPMENT TELEMETRY
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Live equipment parameters and operational status
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {/* CHILLER */}
          {chiller && (
            <EquipmentCard
              equipment={chiller}
              title="Chiller System"
              description="Cooling system performance"
            >
              <div className="grid grid-cols-2 gap-3">
                <TelemetryItem
                  label="Temperature"
                  value={chiller.telemetry.temperature}
                  unit="°C"
                />

                <TelemetryItem
                  label="Pressure"
                  value={chiller.telemetry.pressure}
                  unit="bar"
                />

                <TelemetryItem
                  label="Power"
                  value={chiller.telemetry.power}
                  unit="kW"
                />
              </div>
            </EquipmentCard>
          )}

          {/* WATER PUMP */}
          {pump && (
            <EquipmentCard
              equipment={pump}
              title="Water Pump"
              description="Water circulation performance"
            >
              <div className="grid grid-cols-2 gap-3">
                <TelemetryItem
                  label="Flow Rate"
                  value={pump.telemetry.flow}
                  unit="m³/h"
                />

                <TelemetryItem
                  label="Pressure"
                  value={pump.telemetry.pressure}
                  unit="bar"
                />

                <TelemetryItem
                  label="Frequency"
                  value={pump.telemetry.frequency}
                  unit="Hz"
                />
              </div>
            </EquipmentCard>
          )}

          {/* WATER TANK */}
          {tank && (
            <EquipmentCard
              equipment={tank}
              title="Water Storage Tank"
              description="Water storage monitoring"
            >
              <div className="grid grid-cols-2 gap-3">
                <WaterTankGauge level={tank.telemetry.waterLevel} />

                <div className="flex flex-col justify-center gap-3">
                  <TelemetryItem
                    label="Water Level"
                    value={tank.telemetry.waterLevel}
                    unit="%"
                  />

                  <TelemetryItem
                    label="Water Volume"
                    value={tank.telemetry.volume}
                    unit="m³"
                  />
                </div>
              </div>
            </EquipmentCard>
          )}

          {/* COOLING TOWER */}
          {coolingTower && (
            <EquipmentCard
              equipment={coolingTower}
              title="Cooling Tower"
              description="Heat rejection system"
            >
              <div className="grid grid-cols-2 gap-3">
                <TelemetryItem
                  label="Temperature"
                  value={coolingTower.telemetry.temperature}
                  unit="°C"
                />

                <div className="rounded-lg border border-slate-700/60 bg-[#0B1426] p-3">
                  <p className="text-[10px] text-slate-500">
                    Operational Status
                  </p>

                  <p
                    className={`mt-2 text-lg font-bold capitalize ${
                      coolingTower.status === "normal"
                        ? "text-green-400"
                        : coolingTower.status === "warning"
                          ? "text-yellow-400"
                          : coolingTower.status === "critical"
                            ? "text-red-400"
                            : "text-slate-400"
                    }`}
                  >
                    {coolingTower.status}
                  </p>
                </div>
              </div>
            </EquipmentCard>
          )}

          {/* GENERATOR */}
          {generator && (
            <EquipmentCard
              equipment={generator}
              title="Generator Set"
              description="Backup electrical power source"
            >
              <div className="space-y-3">
                <GeneratorControl generator={generator} />

                <div className="grid grid-cols-2 gap-3">
                  <TelemetryItem
                    label="Voltage"
                    value={generator.telemetry.voltage}
                    unit="V"
                  />

                  <TelemetryItem
                    label="Frequency"
                    value={generator.telemetry.frequency}
                    unit="Hz"
                  />

                  <TelemetryItem
                    label="Power"
                    value={generator.telemetry.power}
                    unit="kW"
                  />
                </div>
              </div>
            </EquipmentCard>
          )}

          {/* HVAC */}
          {hvac && (
            <EquipmentCard
              equipment={hvac}
              title="HVAC System"
              description="Indoor air conditioning"
            >
              <div className="grid grid-cols-2 gap-3">
                <TelemetryItem
                  label="Temperature"
                  value={hvac.telemetry.temperature}
                  unit="°C"
                />

                <div className="rounded-lg border border-slate-700/60 bg-[#0B1426] p-3">
                  <p className="text-[10px] text-slate-500">
                    Operational Status
                  </p>

                  <p
                    className={`mt-2 text-lg font-bold capitalize ${
                      hvac.status === "normal"
                        ? "text-green-400"
                        : hvac.status === "warning"
                          ? "text-yellow-400"
                          : hvac.status === "critical"
                            ? "text-red-400"
                            : "text-slate-400"
                    }`}
                  >
                    {hvac.status}
                  </p>
                </div>
              </div>
            </EquipmentCard>
          )}
        </div>
      </section>

      <p className="text-[10px] text-slate-500">
        Telemetry sourced from centralized SCADA simulation ·
        Automatic updates every 3 seconds.
      </p>
    </main>
  );
}
