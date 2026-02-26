/** 预设图案：坐标数组 [[r,c], ...] */
export type Pattern = readonly [number, number][];

export const PRESETS: Record<string, Pattern> = {
  glider: [
    [0, 1],
    [1, 2],
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  blinker: [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  block: [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ],
};

export type ApplyOptions = {
  /** 是否先清空网格再应用 */
  clearFirst?: boolean;
  /** 是否居中（默认 true） */
  center?: boolean;
};
