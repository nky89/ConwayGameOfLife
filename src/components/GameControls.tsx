import "./GameControls.css";

type Props = {
  isPlaying: boolean;
  speed: number;
  onPlayPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
};

const SPEED_PRESETS = [
  { label: "慢", value: 500 },
  { label: "中", value: 150 },
  { label: "快", value: 50 },
  { label: "极快", value: 16 },
];

export function GameControls({
  isPlaying,
  speed,
  onPlayPause,
  onStep,
  onReset,
  onSpeedChange,
}: Props) {
  return (
    <div className="game-controls">
      <button onClick={onPlayPause} aria-pressed={isPlaying}>
        {isPlaying ? "暂停" : "播放"}
      </button>
      <button onClick={onStep} disabled={isPlaying}>
        单步
      </button>
      <button onClick={onReset}>重置</button>
      <div className="speed-control">
        <span>速度：</span>
        {SPEED_PRESETS.map(({ label, value }) => (
          <button
            key={value}
            className={speed === value ? "active" : ""}
            onClick={() => onSpeedChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
