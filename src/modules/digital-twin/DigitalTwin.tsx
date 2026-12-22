
import { Suspense, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, OrbitControls } from "@react-three/drei";

import HotelModel from "./components/HotelModel";
import EquipmentDetail from "./components/EquipmentDetail";
import FloorSelector, {
  type FloorLevel,
} from "./components/FloorSelector";
import TwinLegend from "./components/TwinLegend";

import { useSCADAStore } from "../../store/useSCADAStore";

interface CameraFocusProps {
  selectedFloor: FloorLevel;
}

function CameraFocus({ selectedFloor }: CameraFocusProps) {
  const { camera } = useThree();

  useEffect(() => {
    const floorPositions: Record<FloorLevel, [number, number, number]> = {
      ground: [0, 1.2, 0],
      floor2: [0, 4.5, 0],
      floor3: [0, 7.8, 0],
    };

    const [x, y, z] = floorPositions[selectedFloor];

    camera.position.set(x + 16, y + 12, z + 18);
    camera.lookAt(x, y, z);
  }, [selectedFloor, camera]);

  return null;
}

export default function DigitalTwin() {
  const [selectedFloor, setSelectedFloor] =
    useState<FloorLevel>("ground");

  const [selectedEquipmentId, setSelectedEquipmentId] =
    useState<string | null>(null);

  const equipment = useSCADAStore((state) => state.equipment);
  const alarms = useSCADAStore((state) => state.alarms);

  const selectedEquipment = equipment.find(
    (item) => item.id === selectedEquipmentId
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            3D Digital Twin
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Interactive 3D visualization of hotel equipment and facilities.
          </p>
        </div>

        <FloorSelector
          selectedFloor={selectedFloor}
          onSelectFloor={setSelectedFloor}
        />
      </div>

      {/* Status Legend */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="mb-3 text-sm font-semibold text-slate-200">
          Equipment Status
        </div>
        <TwinLegend />
      </div>

      {/* 3D Viewer */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220]">
        <div className="absolute left-4 top-4 z-10 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2">
          <p className="text-xs text-slate-400">Selected Area</p>
          <p className="text-sm font-semibold text-cyan-300">
            {selectedFloor === "ground"
              ? "Ground Floor"
              : selectedFloor === "floor2"
                ? "Floor 2"
                : "Floor 3"}
          </p>
        </div>

        <div className="h-[600px] w-full">
          <Canvas
            camera={{
              position: [16, 13, 18],
              fov: 45,
            }}
            shadows
          >
            <CameraFocus selectedFloor={selectedFloor} />

            <ambientLight intensity={0.7} />
            <directionalLight
              position={[10, 15, 10]}
              intensity={1.5}
              castShadow
            />

            <Suspense fallback={null}>
              <HotelModel
                selectedEquipmentId={selectedEquipmentId}
                onSelectEquipment={setSelectedEquipmentId}
              />
            </Suspense>

            <Grid
              position={[0, -0.02, 0]}
              args={[40, 40]}
              cellSize={1}
              cellThickness={0.5}
              cellColor="#334155"
              sectionSize={5}
              sectionThickness={1}
              sectionColor="#475569"
              fadeDistance={35}
              infiniteGrid
            />

            <OrbitControls
              makeDefault
              enableDamping
              minDistance={8}
              maxDistance={55}
              maxPolarAngle={Math.PI / 2}
            />
          </Canvas>
        </div>

        <div className="absolute bottom-4 left-4 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2">
          <p className="text-xs text-slate-400">
            Controls
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Left click: Rotate · Right click: Pan · Scroll: Zoom
          </p>
        </div>
      </div>

      {/* Equipment Detail */}
      {selectedEquipment && (
        <EquipmentDetail
          equipment={selectedEquipment}
          alarms={alarms}
          onClose={() => setSelectedEquipmentId(null)}
        />
      )}
    </div>
  );
}
