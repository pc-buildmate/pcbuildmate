# 11 · 架构决策记录（ADR）

> 每条 ADR 记录：为什么这样决策、拒绝了哪些替代方案、什么条件下应该推翻它。
> **推翻一条 ADR 必须新写一条 ADR**，不能悄悄改实现。

| # | 决策 | 一句话 | 复核触发 |
|---|---|---|---|
| [0001](0001-mvi-revision.md) | MVI + BuildRevision | 一次编辑影响多个输出，必须单一不可变状态 + revision 绑定 | 单配置条目 > 50 |
| [0002](0002-static-catalogue.md) | 静态目录 + 日期化参考价 | 没有数据源就不给数字；裁掉 performance band | 拿到可授权数据源 |
| [0003](0003-no-runtime-llm.md) | 运行时无 LLM | 兼容是规则问题，不是语言问题；LLM 只做开发工具 | 需要解析自然语言输入 |
| [0004](0004-pure-jvm-domain.md) | 纯 JVM domain + 端口 | 用编译期隔离代替纪律 | 模块构建 > 3 分钟 |
| [0005](0005-rules-as-data.md) | 规则数据化 | 新增代际只改数据与 fixture | 出现第 3 条 formula 规则 |
| [0006](0006-three-state-evidence.md) | 三态证据模型 | 三种"责任"，最弱传播，缺字段不通过 | 需要连续置信度 |
| [0007](0007-rule-def-in-contracts.md) | `RuleDef` 放 contracts | 数据解析、领域判定，两边都不认识对方实现 | 第 8 种 kind / formula 变表达式 |
| [0008](0008-state-rejection-textkeys.md) | 状态机拒绝的 TextKey | INVALID_STATE / PREVIEW_NOT_READY 只增不改 | 文案系统改成 reason→key 自动映射 |
| [0009](0009-no-display-output-textkey.md) | 无显示输出文案 | build-level guard，不塞进 15 条规则 | 需要显示器/接口兼容时 |
| [0010](0010-quantity-policy.md) | 数量策略 | 单件类目固定 1 件；多件会让价格翻倍但结论不变 | 支持双路/多卡，或 AddComponent 上线 |
| [0011](0011-pcie-x16-slot-mm.md) | 主板首个 PCIe x16 槽位字段 | 用 `pcieX16SlotMm` / `pcieSlotCount` 逐板记录，覆盖 7.62 mm（#258 修正原 7.52）与「固定第 2 槽」常量 | 3D 视图改用字段，或拿到更细板图 |

## 写 ADR 的格式

```
# ADR-000X · 标题
- 状态：提议 / 已采纳 / 已废弃（被 000Y 取代）
- 影响：哪些模块
- 相关：哪些章节

## 背景      为什么现在要决定
## 决策      做了什么（编号列出，可执行）
## 后果      正面 / 负面（都要写）
## 替代方案  表格：方案 / 为什么不选
## 复核触发条件  什么情况下应该重新讨论
## 答辩口径  一句话怎么说
```
