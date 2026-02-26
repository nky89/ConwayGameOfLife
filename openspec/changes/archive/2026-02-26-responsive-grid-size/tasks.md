## 1. 布局与容器

- [x] 1.1 调整 App 布局，使网格容器占据 flex 剩余空间（grid-wrapper 使用 flex: 1 或类似方式）
- [x] 1.2 为网格容器添加 ref，便于 ResizeObserver 获取尺寸

## 2. 尺寸计算

- [x] 2.1 实现 useGridDimensions(containerRef) hook，用 ResizeObserver 监听容器尺寸
- [x] 2.2 根据容器宽高与最小细胞尺寸（如 4px）计算 rows、cols，设定最小行列数（如 10）

## 3. 动态网格

- [x] 3.1 将 App 中的 ROWS/COLS 常量替换为 useGridDimensions 的返回值
- [x] 3.2 当 rows/cols 变化时重建网格（createGrid）并更新状态
- [x] 3.3 更新 handleReset 使用当前计算得到的 rows/cols

## 4. 网格样式

- [x] 4.1 将 Grid.css 中细胞固定 10px 改为 flex 均分（1fr），设置 min-width/min-height 防止过小
