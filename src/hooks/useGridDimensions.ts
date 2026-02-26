import { useState, useEffect, useRef } from "react";

const MIN_CELL_PX = 4;
const GAP_PX = 1;
const SLOT_PX = MIN_CELL_PX + GAP_PX;
const MIN_ROWS = 10;
const MIN_COLS = 10;
/** 尺寸变化超过此阈值才更新，避免 tick/click 引起的微变化触发重建 */
const CHANGE_THRESHOLD_PX = 8;

export function useGridDimensions(containerRef: React.RefObject<HTMLElement | null>) {
  const [dimensions, setDimensions] = useState({ rows: MIN_ROWS, cols: MIN_COLS });
  const lastSizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w <= 0 || h <= 0) return;

      const prev = lastSizeRef.current;
      if (
        Math.abs(w - prev.w) < CHANGE_THRESHOLD_PX &&
        Math.abs(h - prev.h) < CHANGE_THRESHOLD_PX &&
        prev.w > 0 &&
        prev.h > 0
      ) {
        return;
      }
      lastSizeRef.current = { w, h };

      const cols = Math.max(MIN_COLS, Math.floor(w / SLOT_PX));
      const rows = Math.max(MIN_ROWS, Math.floor(h / SLOT_PX));

      setDimensions((prev) => {
        if (prev.rows === rows && prev.cols === cols) return prev;
        return { rows, cols };
      });
    };

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(update);
    });
    observer.observe(el);
    requestAnimationFrame(update);

    return () => observer.disconnect();
  }, [containerRef]);

  return dimensions;
}
