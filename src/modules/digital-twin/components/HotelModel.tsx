
import { Text } from "@react-three/drei";
import Equipment3D from "./Equipment3D";
import {
  Part,
  Glass,
  FloorSlab,
} from "./FloorModel";

// ==============================
// HOTEL INTERIOR
// ==============================

function RoomInterior({
  x,
  y,
  width = 3,
}: {
  x: number;
  y: number;
  width?: number;
}) {
  return (
    <group position={[x, y, 0]}>
      <Part
        position={[0, 0.55, -1.4]}
        size={[width * 0.65, 0.35, 1.8]}
        color="#F0E8DA"
      />

      <Part
        position={[0, 0.85, -2.25]}
        size={[width * 0.68, 0.8, 0.12]}
        color="#795C42"
      />

      {[-1, 1].map((side) => (
        <Part
          key={side}
          position={[side * width * 0.3, 0.4, -1.4]}
          size={[0.35, 0.55, 0.4]}
          color="#8B6848"
        />
      ))}

      <Part
        position={[width * 0.35, 1, 0.3]}
        size={[0.55, 1.8, 0.7]}
        color="#8B6848"
      />

      <Glass
        position={[0, 1.6, 4.35]}
        size={[width * 0.7, 1.7, 0.06]}
      />
    </group>
  );
}

// ==============================
// GROUND FLOOR
// ==============================

function Lobby() {
  return (
    <group>
      <Part
        position={[-3.5, 0.65, 1]}
        size={[2.6, 1.1, 0.8]}
        color="#79583E"
      />

      <Part
        position={[-3.5, 1.25, 1]}
        size={[2.65, 0.08, 0.85]}
        color="#D9C6A4"
      />

      <Part
        position={[2, 0.45, -1]}
        size={[2.4, 0.65, 0.9]}
        color="#9D8067"
      />

      <Part
        position={[2, 0.95, -1.35]}
        size={[2.4, 0.5, 0.25]}
        color="#B69B80"
      />

      <Part
        position={[2, 0.4, 0.5]}
        size={[1.2, 0.15, 0.7]}
        color="#76543B"
      />

      <Glass
        position={[0, 1.4, 4.45]}
        size={[4, 2.5, 0.08]}
      />

      {[-5.3, 5.3].map((x) => (
        <Part
          key={x}
          position={[x, 1.5, 4.2]}
          size={[0.4, 3, 0.4]}
          color="#BCA889"
        />
      ))}

      <Text
        position={[0, 2.6, 5.1]}
        fontSize={0.32}
        color="#67E8F9"
        anchorX="center"
        outlineWidth={0.025}
        outlineColor="#080D1B"
      >
        HOTEL LOBBY
      </Text>
    </group>
  );
}

// ==============================
// UTILITY ROOMS
// ==============================

function ElectricalRoom() {
  return (
    <group>
      <Part
        position={[-4.3, 1.1, -2.5]}
        size={[2.3, 2.1, 2.5]}
        color="#64748B"
      />

      <Part
        position={[-4.3, 2.3, -2.5]}
        size={[2.5, 0.12, 2.7]}
        color="#334155"
      />

      <Text
        position={[-4.3, 1.4, -1.2]}
        fontSize={0.22}
        color="#67E8F9"
        anchorX="center"
        outlineWidth={0.015}
        outlineColor="#080D1B"
      >
        ELECTRICAL ROOM
      </Text>
    </group>
  );
}

function PumpRoom() {
  return (
    <group>
      <Part
        position={[3.7, 0.25, -2.5]}
        size={[2.2, 0.3, 2]}
        color="#64748B"
      />

      <mesh position={[3.7, 0.9, -2.5]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 1.1, 24]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.45}
          roughness={0.4}
        />
      </mesh>

      <Part
        position={[3.7, 1.7, -2.5]}
        size={[1.1, 0.5, 0.8]}
        color="#64748B"
      />

      <Text
        position={[3.7, 1.9, -1.2]}
        fontSize={0.22}
        color="#67E8F9"
        anchorX="center"
        outlineWidth={0.015}
        outlineColor="#080D1B"
      >
        PUMP ROOM
      </Text>
    </group>
  );
}

// ==============================
// HOTEL FLOORS
// ==============================

function HotelFloor({
  y,
  label,
}: {
  y: number;
  label: string;
}) {
  return (
    <group>
      <FloorSlab y={y} />

      <Part
        position={[0, y + 1.4, -4.45]}
        size={[12, 2.8, 0.15]}
        color="#D8C9B4"
      />

      {[-1, 1].map((side) => (
        <Part
          key={side}
          position={[side * 5.95, y + 1.4, 0]}
          size={[0.15, 2.8, 9]}
          color="#D8C9B4"
        />
      ))}

      {[-2, 2].map((x) => (
        <Part
          key={x}
          position={[x, y + 1.4, -0.2]}
          size={[0.12, 2.8, 8]}
          color="#E2D5C1"
        />
      ))}

      <RoomInterior x={-4} y={y} />
      <RoomInterior x={0} y={y} />
      <RoomInterior x={4} y={y} />

      {[-4, 0, 4].map((x) => (
        <group key={x}>
          <Glass
            position={[x, y + 1.5, 4.4]}
            size={[3.4, 2.1, 0.06]}
          />

          <Part
            position={[x, y + 1.5, 4.44]}
            size={[0.06, 2.1, 0.08]}
            color="#64748B"
          />
        </group>
      ))}

      <Text
        position={[0, y + 2.5, 5.1]}
        fontSize={0.3}
        color="#67E8F9"
        anchorX="center"
        outlineWidth={0.025}
        outlineColor="#080D1B"
      >
        {label}
      </Text>
    </group>
  );
}

// ==============================
// STAIRCASE
// ==============================

function Staircase({ y }: { y: number }) {
  return (
    <group position={[0, y, 0]}>
      {Array.from({ length: 10 }).map((_, index) => (
        <Part
          key={index}
          position={[
            0,
            0.15 + index * 0.25,
            -2.2 + index * 0.42,
          ]}
          size={[1.2, 0.15, 0.48]}
          color="#B69D7E"
        />
      ))}
    </group>
  );
}

// ==============================
// ROOFTOP
// ==============================

function Rooftop() {
  return (
    <group>
      <Part
        position={[0, 9.8, 0]}
        size={[12.5, 0.3, 9.5]}
        color="#8B7355"
      />

      {[-4, -2, 0, 2, 4].map((x) => (
        <Part
          key={x}
          position={[x, 10.5, 0]}
          size={[0.15, 1.1, 8]}
          color="#9B7652"
        />
      ))}

      <Part
        position={[0, 10.5, -4]}
        size={[10, 0.15, 0.15]}
        color="#9B7652"
      />

      <Part
        position={[0, 10.5, 4]}
        size={[10, 0.15, 0.15]}
        color="#9B7652"
      />

      <Text
        position={[0, 11, 4.8]}
        fontSize={0.3}
        color="#67E8F9"
        anchorX="center"
        outlineWidth={0.02}
        outlineColor="#080D1B"
      >
        ROOFTOP
      </Text>
    </group>
  );
}

// ==============================
// LANDSCAPE
// ==============================

function PalmTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 3.2, 10]} />
        <meshStandardMaterial color="#8B6242" />
      </mesh>

      {Array.from({ length: 8 }).map((_, index) => (
        <group
          key={index}
          rotation={[0.25, (index * Math.PI * 2) / 8, 0.2]}
        >
          <mesh
            position={[0, 3.1, 0.8]}
            rotation={[0.5, 0, 0]}
          >
            <coneGeometry args={[0.18, 2, 7]} />
            <meshStandardMaterial color="#34764A" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Bush({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {[
        [-0.25, 0, 0],
        [0.2, 0.1, 0.1],
        [0, 0, -0.2],
      ].map((offset, index) => (
        <mesh
          key={index}
          position={offset as [number, number, number]}
        >
          <sphereGeometry args={[0.4, 12, 12]} />
          <meshStandardMaterial color="#39784B" />
        </mesh>
      ))}
    </group>
  );
}

// ==============================
// LANDSCAPE & GARDEN
// ==============================

function Landscape() {
  return (
    <group>
      {/* Ground */}
      <Part
        position={[0, -0.35, 0]}
        size={[28, 0.3, 24]}
        color="#527C59"
      />

      {/* Swimming Pool */}
      <Part
        position={[8, -0.12, 1]}
        size={[5, 0.15, 3.5]}
        color="#35A6C4"
      />

      {/* Pool Deck */}
      <Part
        position={[8, -0.25, 3.5]}
        size={[7, 0.12, 2]}
        color="#D6C2A1"
      />

      {/* Garden Path */}
      <Part
        position={[0, -0.1, 7.2]}
        size={[5, 0.12, 4]}
        color="#9CA3AF"
      />

      {/* Palm Trees */}
      <PalmTree position={[-10, -0.15, -7]} scale={1.2} />
      <PalmTree position={[-10, -0.15, 5]} scale={1.1} />
      <PalmTree position={[10, -0.15, -7]} scale={1.2} />
      <PalmTree position={[11, -0.15, 6]} scale={1.1} />
      <PalmTree position={[-8, -0.15, 9]} scale={0.9} />
      <PalmTree position={[9, -0.15, 9]} scale={0.9} />

      {/* Bushes */}
      <Bush position={[-7, -0.1, 3]} />
      <Bush position={[7, -0.1, -4]} />
      <Bush position={[-7, -0.1, -3]} />
      <Bush position={[7, -0.1, 7]} />
    </group>
  );
}

// ==============================
// MAIN HOTEL MODEL
// ==============================

export default function HotelModel({
  selectedEquipmentId,
  onSelectEquipment,
}: {
  selectedEquipmentId: string | null;
  onSelectEquipment: (equipmentId: string) => void;
}) {
  return (
    <group>
      {/* Ground Floor */}
      <FloorSlab y={0} />
      <Lobby />
      <ElectricalRoom />
      <PumpRoom />

      {/* Floor 2 */}
      <HotelFloor
        y={3.2}
        label="GUEST ROOMS - FLOOR 2"
      />

      {/* Floor 3 */}
      <HotelFloor
        y={6.4}
        label="GUEST ROOMS - FLOOR 3"
      />

      {/* Staircases */}
      <Staircase y={0.2} />
      <Staircase y={3.4} />

      {/* Rooftop */}
      <Rooftop />

      {/* Garden and Swimming Pool */}
      <Landscape />

      {/* Interactive SCADA Equipment */}
      <Equipment3D
        selectedEquipmentId={selectedEquipmentId}
        onSelect={onSelectEquipment}
      />
    </group>
  );
}
