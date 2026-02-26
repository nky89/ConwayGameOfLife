import { PRESETS } from "../data/presets";
import "./PatternPresets.css";

type Props = {
  onApply: (pattern: readonly [number, number][], clearFirst: boolean) => void;
};

export function PatternPresets({ onApply }: Props) {
  const labels: Record<string, string> = {
    glider: "滑翔机",
    blinker: "眨眼",
    block: "方块",
  };

  return (
    <div className="pattern-presets">
      <span>预设：</span>
      {Object.entries(PRESETS).map(([id, pattern]) => (
        <span key={id} className="preset-group">
          <button onClick={() => onApply(pattern, false)}>{labels[id] ?? id}</button>
          <button
            className="clear-first"
            onClick={() => onApply(pattern, true)}
            title="清空后应用"
          >
            {labels[id] ?? id}（清空）
          </button>
        </span>
      ))}
    </div>
  );
}
