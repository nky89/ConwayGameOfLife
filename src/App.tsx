import { useState, useEffect, useCallback, useRef } from "react";
import { createGrid, tick } from "./simulation";
import { applyPattern } from "./data/applyPattern";
import { useGridDimensions } from "./hooks/useGridDimensions";
import { Grid } from "./components/Grid";
import { GameControls } from "./components/GameControls";
import { PatternPresets } from "./components/PatternPresets";
import "./App.css";

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { rows, cols } = useGridDimensions(containerRef);
  const [grid, setGrid] = useState(() => createGrid(rows, cols));
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    setGrid(createGrid(rows, cols));
  }, [rows, cols]);

  const tickGrid = useCallback(() => {
    setGrid((g) => tick(g));
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setGrid((g) => tick(g));
    }, speed);
    return () => clearInterval(id);
  }, [isPlaying, speed]);

  const handleCellClick = useCallback((r: number, c: number) => {
    setGrid((g) => {
      const next = g.map((row) => [...row]);
      next[r][c] = !next[r][c];
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setGrid(createGrid(rows, cols));
  }, [rows, cols]);

  const handleApplyPattern = useCallback(
    (pattern: readonly [number, number][], clearFirst: boolean) => {
      setGrid((g) => applyPattern(g, pattern, { clearFirst, center: true }));
    },
    []
  );

  return (
    <div className="app">
      <header>
        <h1>康威生命游戏</h1>
      </header>
      <div className="game-area">
        <div className="controls-row">
          <GameControls
            isPlaying={isPlaying}
            speed={speed}
            onPlayPause={() => setIsPlaying((p) => !p)}
            onStep={tickGrid}
            onReset={handleReset}
            onSpeedChange={setSpeed}
          />
        </div>
        <div className="presets-row">
          <PatternPresets onApply={handleApplyPattern} />
        </div>
        <div ref={containerRef} className="grid-wrapper">
          <Grid
            grid={grid}
            editable={!isPlaying}
            onCellClick={handleCellClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
