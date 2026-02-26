# game-canvas Specification

## Purpose
TBD - created by archiving change conway-game-of-life. Update Purpose after archive.
## Requirements
### Requirement: 网格渲染

系统 SHALL 将网格状态可视化为二维细胞阵列，每个细胞 SHALL 根据 alive/dead 显示不同样式。

#### Scenario: 存活细胞显示

- **WHEN** 某细胞为 alive
- **THEN** 该细胞以区别于 dead 的样式显示（如深色 / 高亮）

#### Scenario: 死亡细胞显示

- **WHEN** 某细胞为 dead
- **THEN** 该细胞以背景或低对比样式显示

### Requirement: 点击切换细胞

系统 SHALL 支持用户点击网格中的细胞，以切换其 alive/dead 状态。

#### Scenario: 点击切换 alive

- **WHEN** 用户点击当前为 dead 的细胞
- **THEN** 该细胞变为 alive，界面即时更新

#### Scenario: 点击切换 dead

- **WHEN** 用户点击当前为 alive 的细胞
- **THEN** 该细胞变为 dead，界面即时更新

### Requirement: 编辑模式约束

在播放（自动步进）过程中，系统 MAY 禁止或限制点击编辑；在暂停状态下，系统 SHALL 允许点击编辑。

#### Scenario: 暂停时可编辑

- **WHEN** 模拟处于暂停状态且用户点击细胞
- **THEN** 系统响应点击并切换细胞状态

### Requirement: 响应式网格尺寸

系统 SHALL 根据视口可用区域动态计算网格行列数，使网格尽可能占满可用空间，同时为 header、控制按钮、预设区域预留空间。

#### Scenario: 初始加载

- **WHEN** 页面加载完成
- **THEN** 系统根据当前视口计算可用区域，确定 rows 与 cols，并渲染对应尺寸的网格

#### Scenario: 窗口尺寸变化

- **WHEN** 用户改变窗口大小导致可用区域变化
- **THEN** 系统重新计算 rows 与 cols，并更新网格尺寸

#### Scenario: 预留控件空间

- **WHEN** 计算网格尺寸
- **THEN** 系统 SHALL 确保 header、控制区、预设区不被网格遮挡，网格仅占据剩余可用区域

