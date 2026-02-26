## Why

当前网格固定为 50×50，在不同屏幕尺寸下体验不一：大屏浪费空间，小屏可能溢出。根据视口动态计算网格尺寸，可尽量占满可用区域，同时为操作按钮预留空间，提升各设备的可用性与观感。

## What Changes

- 移除固定的 50×50 网格尺寸
- 根据视口尺寸（扣除 header、控制区、预设区、边距）计算可用区域，动态确定行数、列数
- 窗口尺寸变化时（如 resize）重新计算并重建网格，或提供合理的重算策略
- 细胞尺寸可随可用区域与行列数自适应（保持网格填满可用空间）

## Capabilities

### New Capabilities

- 无

### Modified Capabilities

- `game-canvas`: 新增「响应式网格尺寸」要求：网格行列数 SHALL 基于视口可用空间动态计算，尽可能占满屏幕同时为控件预留空间

## Impact

- App.tsx：初始 grid 尺寸与 handleReset 的逻辑改为基于计算后的 rows/cols
- 新增或扩展 useGridDimensions 等 hooks 计算 rows/cols
- Grid.css：细胞尺寸可能改为相对单位或由 JS 传入
- 可能监听 window resize，在尺寸变化时重新计算网格
