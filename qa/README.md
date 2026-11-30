# QA 矩阵现状

> 生成器：`node tools/gen-matrix.mjs`；检查：`node tools/check-matrix.mjs`
> 期望定义：`tools/matrix-spec.mjs`（单一来源）
> 数据来自真实 JUnit XML + `fixtures-rules-v1.json` + docs/07 的冻结列表，不手填数字。

## 当前结果（2026-11-05）

| 矩阵 | 已覆盖 | 证据 |
|---|---:|---|
| 规则 15×4 | **60/60** | `FixtureTest`；`MISSING` 来自 fixture id 的 `_missing` 后缀（RuleOutcome 仍是 `UNVERIFIED`） |
| 状态机 4×4 + 6×10 | **76/76** | `DiagnosisMachineTest` / `ReplacementMachineTest` 的 `full matrix` |
| 不变量 INV-01..18 | **18/18** | 见下表；测试 + CI 检查 |
| 关键变异 MUT-01..12 | **12/12** | `tools/run-mutations.mjs`；每条改坏源码后目标测试必须失败 |
| Room 契约 | **8/8** | `:data:connectedDebugAndroidTest`（真机，不是 JVM） |

```bash
node tools/gen-matrix.mjs
node tools/check-matrix.mjs
# [matrix] rules 60/60, fsm 76/76, inv 18/18

GRADLE_BIN=./gradlew node tools/run-mutations.mjs
node tools/check-matrix.mjs --mutations
# [matrix] OK — 12/12 关键变异被杀死
```

## 不变量挂载

| INV | 证据 |
|---|---|
| 01 总价 | `RevisionInvariantsTest.inconsistent total` |
| 02 revision id | `WorkspaceRevisionTest.revision ids increase on edit and undo` |
| 03 诊断当前性 | `DefaultBuildComparatorTest.stale diagnosis` |
| 04 EMPTY | `FixtureTest.all rule fixtures match expected outcomes` |
| 05 来源冲突 | `FixtureTest.all 7 rule anchor fixtures`（`fx_source_conflict_gpu_len`） |
| 06 weakest | 同上 |
| 07 Apply 重检 | `ReplacementMachineTest.replacement full matrix` |
| 08 无候选 | `DefaultReplacementAdvisorTest.structured no-candidate` |
| 09 非法事件 | `DiagnosisMachineTest.diagnosis full matrix` |
| 10 Undo | `WorkspaceRevisionTest.revision ids increase on edit and undo` |
| 11 demo 隔离 | `CatalogueParserTest.parses the demo catalogue` |
| 12 过期比较 | `DefaultBuildComparatorTest.stale diagnosis` |
| 13 预算 | `DefaultBudgetRecommenderTest.8000 gaming` |
| 14 替换过滤 | `DefaultReplacementAdvisorTest.300mm gpu` |
| 15 确定性 | `FixtureTest.evaluation is deterministic` |
| 16 依赖矩阵 | `node ci/check-boundaries.mjs` |
| 17 端口契约 | `InMemoryBuildStoreTest` + `RoomBuildStoreTest`（真机 instrumented） |
| 18 无 I/O | `node ci/check-boundaries.mjs` |

## 补充记录（2026-11-20 更新）

- **`test-oracle` 参考模型**：已建（`test-oracle/src/main/...`，规则 + 两张状态机），与生产实现在 60+7 fixture 和 76 格上交叉校验；oracle 自身另有 38 个单测（MiniJson / 规则 / 状态机 / 预算 / 候选过滤）。
- **Room 已在 CI**：`room` job（模拟器，push main / 手动触发）跑 `:data:connectedDebugAndroidTest` + 启动冒烟；PR 上不跑。
- **UI semantics**：Entry / Workspace / 诊断 / 比较 / 3D 预览已有 Compose 测试（Robolectric，JVM 跑）。
- **字段路径三处一致**：`ci/check-field-paths.mjs` 比对 `docs/03 §3.3`、`FieldPathRegistry` 与审计脚本的 `FIELDS`，任何一处增删字段而另两处没跟上都会红。
- **目录审计报告不漂**：`qa/check-audit-report.mjs` 核对 `docs/20` 与审计脚本实测（记录/字段/异常/退出码/URL 数，以及**每条异常的身份**），已进每个 PR 的 `docs` job。
- **答辩 deck 不漂**：`materials/tools/check-deck.mjs` 查页脚「N / 30」、备注 ⏱ 时间轴收在 15:00、附录 D 的「31 records / 176 fields」与目录一致。

Room 契约已补：`:data:connectedDebugAndroidTest` 8/8；契约测试抓到了
`@Insert(REPLACE)` 删除父 build 触发 revision 级联删除的真实 bug，已改 `@Upsert`。

D4 全规则集成已补：`:app:testDebugUnitTest` 的 `RecommendationIntegrationTest`
用完整 15 条规则 + 30 条合并目录，断言预算/无 BLOCKER/无 GPU 核显，不断言具体型号。

## 原则

- 每条 INV 要么有独立断言，要么指向真实 CI 检查；
- 不为了数字写“只调用一次实现”的空测试；
- 变异测试优先于覆盖率数字；
- 矩阵从测试结果生成，不手填。

## 脚本与设备证据

| 文件 | 做什么 | 用法 |
|---|---|---|
| `drive-demo.sh` | 按 `docs/defense/DEMO.md` 的九步驱动真机，按文本找控件、等锚点、逐步截图 | `bash qa/drive-demo.sh run4 qa/screenshots` |
| `verify-release.sh` | 校验发布 APK：sha256、签名（拒绝 debug 证书）、四项权限、ABI、包名、可选 versionName；工具链问题（缺 JDK / build-tools 组件）以退出码 2 单独报告，不会被当成「签名不对」 | `JAVA_HOME=<JDK17+> bash qa/verify-release.sh <apk> <sha256> [版本号]` |
| `check-evidence.mjs` | 发布前检查 `docs/21` 没有 `⬜`、引用的截图都存在 | `node qa/check-evidence.mjs` |
| `check-audit-report.mjs` | 核对 `docs/20` 与审计脚本实测一致：记录/字段/异常/待修/退出码/URL 数，以及**每条异常的身份**（换一条但数量不变也会被抓） | `node qa/check-audit-report.mjs` |
| `release-checklist.md` | 发布当天的操作顺序（tag → 校验 → publish → 回写证据） | 打印或按步骤执行 |

脚本失败时都返回非零，可以直接进发布前清单。

- 截图在 `screenshots/`（三轮九步，800 px 宽 JPG），与 [docs/21](../docs/21-device-evidence.md) §21.2 的表格一一对应；
- 操作步骤与排障：[device-run-tutorial.md](device-run-tutorial.md)；
- 驱动脚本会 `pm clear` 应用数据，跑之前确认设备上没有要保留的配置。
