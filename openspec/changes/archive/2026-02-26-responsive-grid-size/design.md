## Context

当前网格固定 50×50，细胞 10×10px。需改为根据视口动态计算网格尺寸，使网格尽可能占满可用区域，同时为 header、控制按钮、预设选择预留空间。

## Goals / Non-Goals

**Goals:**
- 根据视口可用区域计算网格行列数
- 网格占据主要可视区域，控件（header、controls、presets）保持可见且不被遮挡
- 窗口 resize 时重新计算并更新网格

**Non-Goals:**
- 不实现用户手动输入行列数
- 不实现不同设备间的配置同步

## Decisions

### 1. 尺寸计算：ResizeObserver + 容器 ref

使用 ResizeObserver 监听网格容器尺寸变化，基于容器宽高和单细胞最小尺寸推算行列数。容器由 header、controls、presets 上方的 flex 布局自然限制，无需硬编码像素。

**备选**：仅用 window.innerWidth/Height 并估算控件高度。ResizeObserver 更准确，能反映实际可用区域。

### 2. 细胞尺寸：flex 均分

网格使用 `display: grid`，细胞用 `1fr` 均分。容器尺寸固定后，每个细胞自动填充。可设 `min-width/min-height`（如 4px）避免细胞过小难以点击。

### 3. Resize 行为：重算并重置网格

当可用区域变化导致 rows/cols 改变时，重建网格（清空或尽量保留可见区域内容，后者复杂）。先实现「清空重建」，简单可靠。

### 4. 最小行列数

设定下限（如 10×10），避免极小视口导致网格过小或计算异常。

## Risks / Trade-offs

| 风险 / 取舍 | 缓解措施 |
|-------------|----------|
| Resize 频繁触发导致性能问题 | 使用 debounce 或 requestAnimationFrame 节流 |
| 极端小屏网格过小 | 设定最小行列数，保证可玩性 |
| 重建网格丢失用户编辑 | 当前采用清空重建；后续可考虑裁剪/平移保留 |
