import type { Grid } from "../simulation";
import { createGrid } from "../simulation";
import type { Pattern } from "./presets";

export type ApplyPatternOptions = {
  clearFirst?: boolean;
  center?: boolean;
};

/**
 * 将预设图案应用到网格
 * @param grid 目标网格（会被复制，不原地修改）
 * @param pattern 图案坐标数组
 * @param options clearFirst: 先清空; center: 居中（默认 true）
 */
export function applyPattern(
  grid: Grid,
  pattern: Pattern,
  options: ApplyPatternOptions = {}
): Grid {
  const { clearFirst = false, center = true } = options;
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  let result: Grid = clearFirst ? createGrid(rows, cols) : grid.map((r) => [...r]);

  if (pattern.length === 0) return result;

  const minR = Math.min(...pattern.map(([r]) => r));
  const maxR = Math.max(...pattern.map(([r]) => r));
  const minC = Math.min(...pattern.map(([, c]) => c));
  const maxC = Math.max(...pattern.map(([, c]) => c));
  const patternRows = maxR - minR + 1;
  const patternCols = maxC - minC + 1;

  const offsetR = center ? Math.floor((rows - patternRows) / 2) - minR : 0;
  const offsetC = center ? Math.floor((cols - patternCols) / 2) - minC : 0;

  for (const [r, c] of pattern) {
    const nr = r + offsetR;
    const nc = c + offsetC;
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      result[nr][nc] = true;
    }
  }
  return result;
}
