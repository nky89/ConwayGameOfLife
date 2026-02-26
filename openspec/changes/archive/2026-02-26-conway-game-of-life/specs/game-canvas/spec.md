## ADDED Requirements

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
