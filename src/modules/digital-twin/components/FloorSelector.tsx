export type FloorLevel = "ground" | "floor2" | "floor3";

interface FloorSelectorProps {
  selectedFloor: FloorLevel;
  onSelectFloor: (floor: FloorLevel) => void;
}

const floors: { id: FloorLevel; label: string }[] = [
  { id: "ground", label: "Ground Floor" },
  { id: "floor2", label: "Floor 2" },
  { id: "floor3", label: "Floor 3" },
];

export default function FloorSelector({
  selectedFloor,
  onSelectFloor,
}: FloorSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {floors.map((floor) => {
        const isSelected = selectedFloor === floor.id;

        return (
          <button
            key={floor.id}
            onClick={() => onSelectFloor(floor.id)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
              isSelected
                ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-cyan-500/50 hover:text-white"
            }`}
          >
            {floor.label}
          </button>
        );
      })}
    </div>
  );
}