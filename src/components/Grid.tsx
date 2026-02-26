import type { Grid as GridType } from "../simulation";
import "./Grid.css";

type Props = {
  grid: GridType;
  editable: boolean;
  onCellClick: (r: number, c: number) => void;
};

export function Grid({ grid, editable, onCellClick }: Props) {
  return (
    <div
      className="game-grid"
      style={{
        gridTemplateColumns: `repeat(${grid[0]?.length ?? 0}, 1fr)`,
        gridTemplateRows: `repeat(${grid.length}, 1fr)`,
      }}
    >
      {grid.map((row, r) =>
        row.map((alive, c) => (
          <div
            key={`${r}-${c}`}
            className={`cell ${alive ? "alive" : "dead"}`}
            role="button"
            tabIndex={0}
            aria-pressed={alive}
            onClick={() => editable && onCellClick(r, c)}
            onKeyDown={(e) => {
              if (editable && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onCellClick(r, c);
              }
            }}
          />
        ))
      )}
    </div>
  );
}
