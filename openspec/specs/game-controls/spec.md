# game-controls Specification

## Purpose
TBD - created by archiving change conway-game-of-life. Update Purpose after archive.
## Requirements
### Requirement: 播放与暂停

系统 SHALL 提供播放 / 暂停控制，切换后自动连续步进或停止步进。

#### Scenario: 开始播放

- **WHEN** 用户点击播放
- **THEN** 系统按当前速度周期性地执行 tick，网格持续演化

#### Scenario: 暂停播放

- **WHEN** 用户点击暂停
- **THEN** 系统停止自动步进，网格保持当前状态

#### Scenario: 播放状态指示

- **WHEN** 模拟处于播放或暂停状态
- **THEN** 界面 SHALL 清晰显示当前状态（如按钮文字或图标变化）

### Requirement: 单步

系统 SHALL 提供单步按钮，执行一次 tick 而不进入自动播放。

#### Scenario: 单步执行

- **WHEN** 用户点击单步（且当前为暂停）
- **THEN** 系统执行一次 tick，网格更新为下一时刻

### Requirement: 重置

系统 SHALL 提供重置按钮，将网格清空为全 dead 或恢复上次重置时的状态。

#### Scenario: 重置为空网格

- **WHEN** 用户点击重置
- **THEN** 系统将网格清空为全 dead，并停止播放（若正在播放）

### Requirement: 速度调节

系统 SHALL 提供速度调节控制，用户可改变自动播放的步进间隔。

#### Scenario: 调节速度

- **WHEN** 用户调整速度（如滑块或预设档位）
- **THEN** 系统更新步进间隔，使播放更快或更慢

