## ADDED Requirements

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
