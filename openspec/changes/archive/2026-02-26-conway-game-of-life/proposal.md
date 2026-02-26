## Why

实现康威生命游戏（Conway's Game of Life）的交互式模拟，作为展示细胞自动机概念的经典范例。用户需要一个可玩、可视化的实现，以理解生命游戏的规则与演化模式。

## What Changes

- 新增基于 React + TypeScript 的生命游戏 Web 应用
- 提供可交互的网格画布，支持点击切换细胞状态
- 实现标准康威规则：出生（3 邻）、存活（2–3 邻）、死亡（过密/过疏）
- 提供播放 / 暂停、单步、重置、速度调节等控制
- 可选预设经典图案（如滑翔机、方块、眨眼等）供快速体验

## Capabilities

### New Capabilities

- `simulation-engine`: 核心模拟引擎，包含网格状态、邻域计算、规则应用、步进逻辑
- `game-canvas`: 网格画布组件，渲染细胞状态，支持点击交互设置初始状态
- `game-controls`: 播放 / 暂停、单步、重置、速度调节等 UI 控制
- `pattern-presets`: 预设图案（glider、blinker、block 等）的加载与应用

### Modified Capabilities

- 无

## Impact

- 新增 React 前端应用（Vite 或 Create React App）
- 使用 TypeScript 保障类型安全
- 可能引入 Canvas 2D 或 SVG 进行高效渲染
- 无后端依赖，可静态部署
