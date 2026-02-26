## 1. 项目初始化

- [x] 1.1 使用 Vite 创建 React + TypeScript 项目
- [x] 1.2 配置 TypeScript 与基础脚本（dev/build）
- [x] 1.3 添加基础样式与布局骨架（如居中、栅格区域）

## 2. 模拟引擎（simulation-engine）

- [x] 2.1 实现 createGrid(rows, cols) 创建空网格
- [x] 2.2 实现 countNeighbors(grid, r, c) 邻域计数
- [x] 2.3 实现 applyRules(current, neighbors) 康威规则
- [x] 2.4 实现 tick(grid) 单步函数并返回新网格
- [x] 2.5 为模拟引擎添加单元测试

## 3. 网格画布（game-canvas）

- [x] 3.1 实现 Grid 组件，用 CSS Grid 渲染二维细胞
- [x] 3.2 根据 alive/dead 应用不同细胞样式
- [x] 3.3 实现点击细胞切换状态，且仅在暂停时可编辑

## 4. 游戏控制（game-controls）

- [x] 4.1 实现播放 / 暂停按钮及 isPlaying 状态
- [x] 4.2 使用 setInterval 实现按 speed 周期 tick
- [x] 4.3 使用 useRef 持有最新 grid 避免闭包陈旧
- [x] 4.4 实现单步按钮
- [x] 4.5 实现重置按钮（清空网格并停止播放）
- [x] 4.6 实现速度调节（滑块或预设档位）

## 5. 预设图案（pattern-presets）

- [x] 5.1 定义 glider、blinker、block 的坐标数据
- [x] 5.2 实现 applyPattern(grid, pattern, options) 居中应用
- [x] 5.3 实现「清空后应用」选项
- [x] 5.4 在 UI 中增加预设选择下拉 / 按钮并调用应用逻辑

## 6. 集成与收尾

- [x] 6.1 将 Grid、Controls、Presets 整合到主 App 组件
- [x] 6.2 统一状态流（grid、isPlaying、speed）与事件处理
- [x] 6.3 验证所有 spec 场景并可手动回归测试
