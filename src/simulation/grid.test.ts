import { describe, it, expect } from "vitest";
import {
  createGrid,
  countNeighbors,
  applyRules,
  tick,
  type Grid,
} from "./grid";

describe("createGrid", () => {
  it("creates empty grid with all cells dead", () => {
    const grid = createGrid(3, 4);
    expect(grid.length).toBe(3);
    expect(grid[0].length).toBe(4);
    expect(grid.every((row) => row.every((cell) => !cell))).toBe(true);
  });
});

describe("countNeighbors", () => {
  it("counts 8 neighbors for center cell", () => {
    const grid: Grid = [
      [true, true, true],
      [true, false, true],
      [true, true, true],
    ];
    expect(countNeighbors(grid, 1, 1)).toBe(8);
  });

  it("counts only existing neighbors at boundary", () => {
    const grid: Grid = [
      [true, false],
      [false, true],
    ];
    expect(countNeighbors(grid, 0, 0)).toBe(1);
  });
});

describe("applyRules", () => {
  it("birth: dead with 3 neighbors becomes alive", () => {
    expect(applyRules(false, 3)).toBe(true);
  });

  it("survive: alive with 2 or 3 neighbors stays alive", () => {
    expect(applyRules(true, 2)).toBe(true);
    expect(applyRules(true, 3)).toBe(true);
  });

  it("overcrowding: alive with 4+ neighbors dies", () => {
    expect(applyRules(true, 4)).toBe(false);
  });

  it("isolation: alive with 0 or 1 neighbors dies", () => {
    expect(applyRules(true, 0)).toBe(false);
    expect(applyRules(true, 1)).toBe(false);
  });
});

describe("tick", () => {
  it("returns new grid without mutating original", () => {
    const grid = createGrid(2, 2);
    grid[0][0] = true;
    const next = tick(grid);
    expect(next).not.toBe(grid);
    expect(grid[0][0]).toBe(true);
  });

  it("blinker oscillates", () => {
    const horiz: Grid = [
      [false, true, false],
      [false, true, false],
      [false, true, false],
    ];
    const vert = tick(horiz);
    expect(vert[1]).toEqual([true, true, true]);
  });
});
