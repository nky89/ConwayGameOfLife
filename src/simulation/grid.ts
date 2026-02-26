/** 二维布尔网格，true = alive, false = dead */
export type Grid = boolean[][];

/**
 * 创建空网格，所有细胞为 dead
 * @param rows 行数
 * @param cols 列数
 */
export function createGrid(rows: number, cols: number): Grid {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => false)
  );
}

/**
 * 计算细胞 (r, c) 的 8 邻域中存活细胞数量
 * 边界外视为 dead
 */
export function countNeighbors(grid: Grid, r: number, c: number): number {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  let count = 0;

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc]) {
        count++;
      }
    }
  }
  return count;
}

/**
 * 康威规则：根据当前状态和邻居数返回下一时刻状态
 * 出生: 3 邻 | 存活: 2-3 邻 | 死亡: 过密或过疏
 */
export function applyRules(current: boolean, neighbors: number): boolean {
  if (current) {
    return neighbors === 2 || neighbors === 3;
  }
  return neighbors === 3;
}

/**
 * 单步演化：根据当前网格计算下一时刻网格
 * 不修改原网格，返回新网格
 */
export function tick(grid: Grid): Grid {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const next: Grid = createGrid(rows, cols);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const neighbors = countNeighbors(grid, r, c);
      next[r][c] = applyRules(grid[r][c], neighbors);
    }
  }
  return next;
}
