# simulation-engine Specification

## Purpose
TBD - created by archiving change conway-game-of-life. Update Purpose after archive.
## Requirements
### Requirement: 网格状态管理

系统 SHALL 维护一个二维布尔网格，表示每个细胞 alive / dead 状态。网格尺寸 SHALL 可配置（行数、列数）。

#### Scenario: 创建空网格

- **WHEN** 指定行数 R 和列数 C
- **THEN** 系统创建一个 R×C 网格，所有细胞初始为 dead

#### Scenario: 设置细胞状态

- **WHEN** 用户或预设指定坐标 (r, c)
- **THEN** 系统可将该细胞设置为 alive 或 dead

### Requirement: 邻域计算

系统 SHALL 正确计算每个细胞的 8 邻域（上、下、左、右及四个对角线）中存活细胞数量。

#### Scenario: 中心细胞邻域

- **WHEN** 计算不在边界的细胞 (r, c) 的邻域
- **THEN** 系统统计其 8 个邻居中 alive 的数量，范围 0–8

#### Scenario: 边界细胞邻域

- **WHEN** 计算边界或角落细胞的邻域
- **THEN** 系统只统计实际存在的邻居（边界外视为 dead），数量范围 0–8

### Requirement: 康威规则应用

系统 SHALL 按照标准康威规则更新网格：出生（3 邻）、存活（2–3 邻）、死亡（过密或过疏）。

#### Scenario: 出生

- **WHEN** 某 dead 细胞恰好有 3 个存活邻居
- **THEN** 下一时刻该细胞变为 alive

#### Scenario: 存活

- **WHEN** 某 alive 细胞有 2 或 3 个存活邻居
- **THEN** 下一时刻该细胞保持 alive

#### Scenario: 过密死亡

- **WHEN** 某 alive 细胞有 4 个或更多存活邻居
- **THEN** 下一时刻该细胞变为 dead

#### Scenario: 过疏死亡

- **WHEN** 某 alive 细胞有 0 或 1 个存活邻居
- **THEN** 下一时刻该细胞变为 dead

### Requirement: 步进逻辑

系统 SHALL 提供单步（tick）函数，根据当前网格计算下一时刻网格，并返回新网格（不原地修改原网格）。

#### Scenario: 单步执行

- **WHEN** 调用 tick(grid)
- **THEN** 系统返回应用康威规则后的新网格，原 grid 不变

