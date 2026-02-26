# pattern-presets Specification

## Purpose
TBD - created by archiving change conway-game-of-life. Update Purpose after archive.
## Requirements
### Requirement: 预设图案数据

系统 SHALL 内置至少以下经典预设图案的坐标数据：glider（滑翔机）、blinker（眨眼）、block（方块）。

#### Scenario: 预设图案可用

- **WHEN** 用户选择任一预设
- **THEN** 系统能够返回该图案的坐标数组，可正确渲染为标准形态

### Requirement: 应用预设到网格

系统 SHALL 提供将预设图案应用到当前网格的能力，可指定应用位置（如居中）。

#### Scenario: 居中应用预设

- **WHEN** 用户选择预设并选择「居中应用」
- **THEN** 系统将图案坐标平移到网格中心，写入当前网格，超出部分裁剪

#### Scenario: 应用不覆盖未选中区域

- **WHEN** 用户应用预设
- **THEN** 系统只修改预设坐标对应的细胞，其余细胞 SHALL 保持不变（除非选择「清空后应用」）

### Requirement: 清空后应用

系统 SHALL 提供「清空后应用」选项，先将网格重置为全 dead 再应用预设。

#### Scenario: 清空后应用

- **WHEN** 用户选择「清空后应用」并选择预设
- **THEN** 系统先将网格清空，再将预设图案居中写入

