<!--
译文说明：
- 本文件译自 ../complete-map.md，英文版仍为权威来源。
- 翻译采用云基础设施 / SRE / 平台工程语境，保留能力 ID、技能 ID、证据谓词、字段名和 RFC 编号。
- 如中英文存在歧义，以英文版为准；实质性变更须先进入英文版并按需经过 RFC 流程。
-->

# SRE 能力目录 — v1.4

> 日期：2026-05-15（活跃设计阶段）  
> 权威语言：**英语**。本地化（zh-CN 等）维护在单独的翻译包中，版本标记与此目录关联。  
> 源交叉检查：`Cloud_Infra_Capability_Framework.md` × `sre_kb_all_platforms.json` × `Ops_en.md`  
> 治理：RFC 风格（参见 `workflows/rfc-governance/`）  
> 配套：`evidence_predicates.yaml` — 每个证据门禁的机器可验证的谓词定义  

---

## v1.4 新增内容（对比 v1.3，2026-05-14）

1. **新增四个领域（Tier 1 基础设施）：**  
   - 领域 13 `kb` — 知识与文档。3 层，6 能力，36 技能项。  
   - 领域 14 `biz` — 业务健康映射。3 层，5 能力，25 技能项。  
   - 领域 15 `aio` — AIOps。3 层，5 能力，25 技能项。  
   - 领域 16 `tm` — 团队能力与运营模型。3 层，7 能力，35 技能项。  

2. **现有领域新增能力：**  
   - `sec.secrets`（第 9.2 层）— 密钥管理。KMS 管理，轮换，审计。  
   - `obs.pipeline`（第 1.1 元层）— 遥测管道可靠性。收集器/聚合器自身的 SLO。  
   - `obs.mesh`（第 1.2 扩展层）— 服务网格可观测性。mTLS，网格重试，网格 RBAC。  
   - `inc.customer`（第 2.2 层）— 客户可靠性承诺。信用政策，客户复盘，SLA 与 SLO 偏离。  
   - `rel.vendor`（第 6.3 层）— 供应商/SaaS 工具链风险。多供应商兜底，依赖关系态势。  

3. **术语重命名 — “capacity” → “capability”** 用于评分单元。`cap.*` 领域保留“容量”因为其指代运营资源（CPU/内存/冗余），而非框架的评分单元。工具兼容性已编写别名映射。  

4. **严重性分类拆分（待 RFC-2026-002）：** `service_tier` 将使用 **T0–T3**；`incident_severity` 将使用 **SEV0–SEV3**。在 RFC 通过前，现有 P 前缀字符串（P0/P1/P2/P3 用于层级和严重性）在继承内容中保留，理解为别名。  

5. **每个能力新增三个框架级字段：**  
   - `applicability` — `all` / `selected` / `org-only` / `opt`。区分目录模式与工作空间模式。  
   - `target_level` + `target_date` + `progression_plan` — 将目录从快照转变为路线图。  
   - `criticality`（P0/P1/P2）+ `dependency_role` + `business_outcome_link` — 用于排序和取舍的优先级维度。  

6. **按能力定义所有权模型：** 能力负责人 / 平台负责人 / 证据负责人 / 实施轨道 / 评分审批人。在 Q2 覆盖全目录补齐。  

7. **权威矩阵：** `reg` 拥有 *声明* 的身份和分类学。`plt.cmdb` 拥有 *观察* 的实例状态。`reg.asset-relations` 拥有 *推导* 的图连接它们。  

8. **通用评分依赖规则：** 一个能力不能被评分高于任何硬性上游依赖所需的最低成熟度。区分硬性依赖与软性依赖。  

9. **分母置信度状态：** 每个能力分母的 Provisional / Verified / Certified。L3/L4 评分受 `Verified` 或更高限制。  

10. **L4 接受 ↔ 质量配对：** 每个 AI 接受类 L4 门禁都要配套 AI 质量门禁（盲样一致性、事后错误率或结果相关性）。只有接受率、没有质量验证，只能说明团队愿意采纳 LLM 输出。  

11. **目录呈现重新排序为层级**（基础 → 遥测 → 运营 → 可靠性 → 特殊）。领域 ID 不变；仅呈现顺序。  

12. **L4 指标重构** 在 `cap.cost`（持续资源利用率替代季度节省 %），`rel.chaos`（应急计划覆盖替代发现配额），`inc.comms`（自愈率与沟通完整性配对）。  

13. **自动化运行时 EBP 强制** 添加到 `rel.slo` 作为 L4 标准（SLO 燃烧时自动限流 / 降级 / 抛载），不仅限于变更时冻结。  

14. **L1–L4 梯度重构**（单向应用；现有评分延续）：  
   - L0 缺失  
   - L1 存在且被至少一个生产服务使用，有明确所有者  
   - L2 标准化  
   - L3 强制 / 集成  
   - L4 优化 / 预测 / 自纠正  

15. **`prv.lifecycle` 添加一个技能** 用于 B3 决策：24 小时内检测资源浪费（替代 v1.2 `svc.bootstrap.04` 迁移 TBD）。  

> **迁移影响。** 4 个新领域，5 个现有领域新增能力，术语重命名，schema 字段新增，呈现重新排序。v1.3 评分通过别名延续。完整迁移语义见附录 B。  

---

## 文档描述

**范围。** 云基础设施 SRE 团队的运维能力 —— 特别是运维容器平台、流量平台、网络平台、存储平台和 Shared-SRE 所需的能力成熟度。v1.4 还新增了 **团队自身运作方式** 作为领域 16（`tm`）。  

**不在范围。** 平台产品对外提供的产品功能能力。当 SRE 运维能力依赖平台功能时，该依赖通过 PM Track 推进，但不改变能力负责人。  

**目的。** SRE 能力建设的单一度量基线，支持季度 Review、Hexagon 系统上架、OKR 对齐和 PM Track 风险量化。v1.4 引入 *目标层级* 和 *演进计划*，使目录不仅是快照，也能作为路线图使用。  

**关键约束。**  
- 证据驱动评分；无证据的自我评估不被接受。  
- 同一技能在每个工作空间（每平台）独立评分；目录层级不合并评分。  
- 框架定义在 12 个月冻结内迭代；v1.4 是设计练习建立 v1.x。  
- PM Track 依赖不改变能力负责人。  
- 成熟度评分在能力的 `decay_days` 窗口内有效；旧评分自动转为 `Decaying` 并需重新验证。  
- 目录侧变更需通过 RFC（参见 `workflows/rfc-governance/`）。  

---

## 总计

| 领域 | ID | 层 | 能力 | 技能 | 与 v1.3 差异 |
|---|---|---|---|---|---|
| 可观测性与监控 | `obs` | 5 | 11 | 70 | +`obs.pipeline` (6), +`obs.mesh` (6) |
| 故障管理 | `inc` | 4 | 7 | 50 | +`inc.customer` (6) |
| 变更与发布管理 | `chg` | 3 | 5 | 38 | — |
| 服务上架 | `svc` | 3 | 5 | 31 | — |
| 容量与资源管理 | `cap` | 4 | 5 | 33 | — |
| 可靠性工程 | `rel` | 3 | 6 | 49 | +`rel.vendor` (6) |
| 应急操作与 SOP | `emg` | 2 | 3 | 21 | — |
| 平台工程与自助化 | `plt` | 3 | 3 | 24 | — |
| 安全与合规 | `sec` | 2 | 4 | 28 | +`sec.secrets` (6) |
| 事件操作与大促管理 | `evt` | 3 | 3 | 16 | — |
| 服务与资产注册表 | `reg` | 3 | 8 | 37 | +2 技能 (`reg.svc-owner.05`, `.06` HR/commit 信号) |
| 部署与操作平台 | `prv` | 3 | 4 | 30 | +1 技能 (`prv.lifecycle.07`), +2 (`prv.permissions.07`, `.08`) |
| **知识与文档** | **`kb`** | **3** | **6** | **36** | **新增** |
| **业务健康映射** | **`biz`** | **3** | **5** | **25** | **新增** |
| **AIOps** | **`aio`** | **3** | **5** | **25** | **新增** |
| **团队能力与运营模型** | **`tm`** | **3** | **7** | **35** | **新增** |
| **总计** | | **50** | **87** | **548** | **+12 层，+28 能力，+156 技能** |

---

## 源交叉映射

| 框架领域 | KB 章节 | Ops_en 映射 | 平台状态 |
|---|---|---|---|
| obs | Ch3 监控/日志平台 | 质量控制 → 质量观测 | 监控平台 + Grafana（部分） |
| inc | Ch5 故障管理 | 质量控制 → 故障管理 | 故障平台（部分） |
| chg | Ch6 变更管理 | 变更管理 | 发布平台（存在；SLO 门禁缺失） |
| svc | — | 交付（所有“平台：无”） | 无平台；待构建 |
| cap | Ch7 容量管理 | 容量管理 | 预算平台（存在；预测缺失） |
| rel | Ch5.6 DR/SLO | 质量控制 → 版本/DR | 无完整 SLO 平台 |
| emg | Ch4 告警操作 | 应急操作（SOP） | 无 SOP 引擎；待构建 |
| plt | Ch2 团队管理（排除） | 需求管理 | Jira（需求）；CMDB（部分） |
| sec | Ch10 安全与合规 | — | 安全工单平台（SMP） |
| evt | Ch5.8 大促准备 | —（完全缺失） | 无平台；全部待构建 |
| reg | 所有章节隐含 | 无明确章节；v1.2 审查中浮现缺口 | 无平台；SOT 层待构建 |
| prv | Ch6（发布）、Ch3（资源部署）隐含 | 交付 / 操作门户（部分） | 分散；部分层有门户但无统一部署平台 |
| **kb** | **SOP / 操作手册 / 复盘章节隐含** | **文档（无明确章节）** | **无 KM 平台；待构建（RAG 基础对 AI 门禁关键）** |
| **biz** | **—** | **—（完全缺失）** | **组织级 NOC 存在（技术 ↔ 业务 SLO 对齐）；平台绑定待定** |
| **aio** | **—** | **—（完全缺失）** | **无 AIOps 平台；待构建（受 kb.rag 运营限制）** |
| **tm** | **Ch2 团队管理（v1.4 新纳入范围）** | **—（v1.3 排除）** | **无平台；HR 相邻。每个平台团队自行评分。** |

---

## 阅读指南

每个能力包含：

- **目的陈述**：1–2 句简介，说明能力解决的问题及其在同类中的位置。  
- **成熟度层级**（L1–L4）：定性标准。（v1.4 引入可选 L0 = 缺失；并非所有能力会使用。）  
- **覆盖率分母**：覆盖率测量的宇宙。许多分母（T0/T1 服务、告警类型、组件类型）本身是权威注册表，由领域 11（`reg`）维护。  
- **衰减窗口**：`decay_days` — 重新验证周期。此窗口后，Hexagon 将技能转为 `Decaying`。  
- **证据门禁**（每层级）：基于命名谓词的布尔表达式。谓词定义、证据类型和自动化检查存于 `evidence_predicates.yaml`。  
- **技能表**：ID、描述、前置技能 ID（`Requires`）。  

v1.4 对所有能力应用三个新框架级概念：

| 概念 | 字段 | 默认值 |
|---|---|---|
| 适用范围 | `applicability` | `all` |
| 目标 / 路线图 | `target_level`, `target_date`, `progression_plan` | （每工作空间） |
| 优先级 | `criticality`, `dependency_role`, `business_outcome_link` | `criticality: P1` |

这些字段在工作空间层级（每平台评分）和目录层级（默认值）声明。  

---

## 架构层级（呈现顺序）

| 层级 | 领域 |
|---|---|
| **层级 1 — 基础设施 / 基础层** | `reg`, `plt`, `prv`, `kb`, `biz`, `aio`, `sec`, `tm` |
| **层级 2 — 遥测** | `obs` |
| **层级 3 — 运营工作流** | `svc`, `chg`, `cap`, `inc`, `emg` |
| **层级 4 — 可靠性工程** | `rel` |
| **层级 5 — 特殊模式** | `evt` |

层级顺序仅为呈现用途。领域 ID 和数字（1–16）保持稳定。

# TIER 1 — 基础设施 / 基底

其他所有层级均从中读取或受其限制。此处的成熟度会制约整体成熟度（遵循通用的评级依赖规则）。

---
 /think

## 领域 11: 服务与资产注册表 (`reg`)

> **为什么需要这个领域。** 许多能力会引用"所有 T0/T1 服务"、"所有告警类型"或"所有组件"作为覆盖率分母。如果没有这些分类的权威数据源，这些分母将无法验证——覆盖率门禁将基于证明。领域 `reg` 提供了其他领域门禁所依赖的权威数据源。

### 层 11.1: 服务清单与分级

#### reg.svc-catalog — 主服务目录

> 权威的机器可读库存，包含所有生产服务。目录中所有 T0/T1 服务覆盖率门禁的分母，以及分层、所有权和部署映射的身份锚点。

| 层级 | 标准 |
|---|---|
| L1 | 规范服务身份架构文档化；手动目录（表格/维基）；覆盖率 > 0%。 |
| L2 | 支持 API 访问的机器可读目录；服务创建注册流程；覆盖率 ≥ 0.80 生产服务。 |
| L3 | 生产部署受目录注册门禁；CI/CD 自动检测服务增减；目录以 SLO 形式发布为平台服务；覆盖率 ≥ 0.95。 |
| L4 | 目录新鲜度最大年龄 ≤ 24 小时；孤儿服务检测精度 ≥ 0.90；消费者领域覆盖率门禁失败率 < 0.01；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有正在运行的生产服务（真实数据：CI/CD 日志中观察到的部署）。  
**衰减窗口**：90 天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `服务身份架构文档存在 AND 手动目录存在` | `支持 API 的机器可读目录 AND 注册流程存在 AND 覆盖率 ≥ 0.80` | `生产部署受注册门禁 AND CI/CD 自动检测 AND 目录 SLO 发布 AND 覆盖率 ≥ 0.95` | `新鲜度最大年龄小时 ≤ 24 AND 孤儿检测精度 ≥ 0.90 AND 消费者门禁失败率 < 0.01 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义规范服务身份架构（ID、名称、版本、所有者、依赖项、生命周期状态） | reg.svc-catalog.01 | — |
| 维护支持 API 访问的机器可读服务目录 | reg.svc-catalog.02 | reg.svc-catalog.01 |
| 将服务注册作为生产部署的门禁 | reg.svc-catalog.03 | reg.svc-catalog.02, chg.cicd.05 |
| 从 CI/CD 流水线自动检测服务增减并同步目录 | reg.svc-catalog.04 | reg.svc-catalog.03 |
| 以 SLO 跟踪的新鲜度目标发布服务目录为平台服务 | reg.svc-catalog.05 | reg.svc-catalog.04 |

#### reg.svc-tier — 服务层级分类

> 权威层级分类（T0/T1/T2/T3 — 原为P0/P1/P2/P3，待RFC-2026-002更新）按服务划分，包含量化阈值及与故障后影响现实的准确性验证。层级错误会导致下游所有覆盖率门禁错误。

| 层级 | 标准 |
|---|---|
| L1 | 包含层级标准文档（T0/T1/T2/T3）及定性阈值；按服务手动分配。 |
| L2 | 定义量化阈值（收入影响 / 用户覆盖 / SLA承诺）；包含SRE负责人审批的分配流程；覆盖率 ≥ 0.80 的目录服务。 |
| L3 | 每年与业务方共同进行层级评审；包含层级变更审计日志及审批证据；T0/T1服务覆盖率 = 1.0。 |
| L4 | 层级分类准确性 ≥ 0.95（基于故障后影响现实数据验证）；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有服务在 `reg.svc-catalog` 中。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `层级标准文档存在 AND 手动层级分配存在` | `量化阈值定义 AND 分配流程与审批存在 AND 覆盖率 ≥ 0.80` | `年度层级评审执行 AND 层级变更审计日志存在 AND T0/T1覆盖率 = 1.0` | `层级分类准确性 ≥ 0.95 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义带有定量阈值的层级标准（收入影响、用户覆盖、SLA承诺） | reg.svc-tier.01 | reg.svc-catalog.01 |
| 操作层级分配流程并获取SRE负责人审批；记录证据 | reg.svc-tier.02 | reg.svc-tier.01 |
| 与业务方共同执行年度层级评审 | reg.svc-tier.03 | reg.svc-tier.02 |
| 审核层级分类准确性与故障后影响数据；触发多层级偏差的重新分类 | reg.svc-tier.04 | reg.svc-tier.03, inc.postmortem.02 |

#### reg.svc-owner — 服务所有权映射

> 标准的服务到团队和服务到值班团队映射，通过重组后自动检测所有权缺口。没有此能力，告警路由和责任团队归属将变得无从下手。v1.4新增HR信号和代码提交信号来源，用于主动检测所有权漂移。

| 层级 | 标准 |
|---|---|
| L1 | 服务到团队映射文档化（手动）；维护联系人列表。 |
| L2 | 标准所有权API；值班轮换映射；覆盖率 ≥ 0.80。 |
| L3 | 自动检测所有权缺口；重组触发流程；HR信号同步（离职、角色变更）激活；覆盖率 ≥ 0.95。 |
| L4 | 所有权新鲜度最大年龄 ≤ 30天；所有权缺口自动检测召回率 ≥ 0.95；代码提交信号同步确认声明所有权；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有服务在 `reg.svc-catalog` 中。  
**衰减窗口**: 90天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_ownership_doc_exists AND contact_list_exists` | `ownership_api_exists AND oncall_mapping_exists AND coverage >= 0.80` | `ownership_gap_detection_active AND reorg_trigger_workflow_exists AND hr_signal_sync_active AND coverage >= 0.95` | `ownership_freshness_max_age_days <= 30 AND gap_detection_recall >= 0.95 AND commit_signal_ratification_active AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 维护标准的服务到所属团队映射并提供API访问权限 | reg.svc-owner.01 | reg.svc-catalog.01 |
| 维护服务到值班轮换映射 | reg.svc-owner.02 | reg.svc-owner.01, inc.oncall.01 |
| 自动检测所有权缺口（无活跃所有者或已下线所有者的服务） | reg.svc-owner.03 | reg.svc-owner.01 |
| 在团队重组事件触发所有权审查 | reg.svc-owner.04 | reg.svc-owner.03 |
| 将HR信号（离职、角色变更）同步至所有权缺口检测（v1.4新增） | reg.svc-owner.05 | reg.svc-owner.03 |
| 通过代码提交信号（实际合并者）确认声明所有权（v1.4新增） | reg.svc-owner.06 | reg.svc-owner.05 |

#### reg.deployment-map — 服务部署映射

> 每个服务实际部署位置的规范映射：环境、集群、实例、区域、版本。将服务标识（`reg.svc-catalog`）与运行时部署位置关联；运行时拓扑（`obs.topo`）必须与其保持一致。

| 层级 | 标准 |
|---|---|
| L1 | 每个服务的部署记录（环境 × 集群 × 版本）存在；手动维护。 |
| L2 | 部署记录自动同步自 CI/CD（`chg.cicd`）；环境-版本表可通过 API 查询；覆盖率 ≥ 0.80 生产服务。 |
| L3 | 每个环境的实时部署记录；实例到主机的映射可推导；运行时拓扑与声明式部署记录的对齐门禁在 `obs.topo` 中激活；覆盖率 ≥ 0.95。 |
| L4 | 部署记录新鲜度最大年龄 ≤ 15 分钟；运行时与声明式拓扑漂移检测召回率 ≥ 0.95；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有正在运行的生产服务（与 `reg.svc-catalog` 交叉验证）。  
**衰减窗口**：60 天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `per_service_deployment_record_exists AND manual_maintenance` | `auto_sync_from_cicd AND env_version_api AND coverage >= 0.80` | `real_time_deployment_record AND instance_to_host_mapping AND topology_reconciliation_gate_active AND coverage >= 0.95` | `deployment_record_freshness_max_age_minutes <= 15 AND topology_drift_detection_recall >= 0.95 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 维护每个服务的部署记录：环境 × 集群 × 版本 × 区域 | reg.deployment-map.01 | reg.svc-catalog.01 |
| 每次部署时自动从 CI/CD 同步部署记录 | reg.deployment-map.02 | reg.deployment-map.01, chg.cicd.08 |
| 每个环境推导实例到主机的映射 | reg.deployment-map.03 | reg.deployment-map.02, plt.cmdb.02 |
| 将追踪推导的运行时拓扑与声明式部署记录对齐；标记漂移 | reg.deployment-map.04 | reg.deployment-map.03, obs.topo.01 |
| 跟踪部署记录新鲜度作为注册表 SLO | reg.deployment-map.05 | reg.deployment-map.02 |

---

### 层级 11.2：跨领域受控词汇表

> 以下的分类法 —— 告警类型和运营事件 —— 被多个领域（`inc`, `chg`, `emg`, `obs`）使用。它们必须在所有消费者中版本对齐；`inc.lifecycle` 中的 SEV1 必须与 `chg.risk` 中的 SEV1 完全等价。

#### reg.alert-tax — 告警类型目录

> 告警类型标准目录 — id、严重性、所属团队、SOP链接、SLI映射 — 被 `obs.alert-def` 和 `obs.alert-sop` 消费。

| 层级 | 标准 |
|---|---|
| L1 | 告警类型schema文档化；手动列表。 |
| L2 | 可搜索的告警类型注册表（带API）；被 `obs.alert-def` 和 `obs.alert-sop` 消费；覆盖率 ≥ 0.80 活跃告警规则。 |
| L3 | 告警注册作为新告警规则部署的门禁；年度分类法评审；弃用类型追踪；覆盖率 ≥ 0.95。 |
| L4 | 告警类型漂移检测（未注册即部署的规则）召回率 ≥ 0.95；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有可观测性平台上的已部署告警规则。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `alert_type_schema_doc_exists AND manual_alert_list_exists` | `searchable_registry_with_api AND consumed_by_alert_platforms AND coverage >= 0.80` | `alert_registration_gate_active AND annual_taxonomy_review_executed AND coverage >= 0.95` | `alert_drift_detection_recall >= 0.95 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义标准告警类型schema（id、严重性、所属团队、SOP链接、SLI映射） | reg.alert-tax.01 | — |
| 维护被 `obs.alert-def` 和 `obs.alert-sop` 消费的可搜索告警类型注册表 | reg.alert-tax.02 | reg.alert-tax.01 |
| 年度告警分类法评审；弃用陈旧类型 | reg.alert-tax.03 | reg.alert-tax.02 |
| 强制告警注册作为新告警规则部署的门禁 | reg.alert-tax.04 | reg.alert-tax.02 |

#### reg.event-tax — 操作事件分类

> 跨领域受控的词汇表，包括严重性（SEV0–SEV3，待 RFC-2026-002）、变更类型、标准操作程序（SOP）类别和维护窗口。集中化管理，以便消费领域引用相同的版本化定义。

| 层级 | 标准 |
|---|---|
| L1 | 每个操作分类在消费领域中记录；尚未集中化。 |
| L2 | 集中化分类注册表并提供 API；消费领域引用注册表版本；覆盖率 ≥ 0.80 的分类。 |
| L3 | 强制跨领域一致性校验；年度分类审查；覆盖率 ≥ 0.95。 |
| L4 | 分类版本不匹配检测召回率 ≥ 0.95；消费领域合规性 ≥ 0.99；覆盖率 = 1.0。 |

**覆盖率分母**: 所有被消费领域引用的操作分类。  
**衰减窗口**: 365 天。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `taxonomies_documented_in_consumer_domains` | `centralized_registry_with_api AND consumer_references_registry AND coverage >= 0.80` | `cross_domain_consistency_check_enforced AND annual_taxonomy_review AND coverage >= 0.95` | `version_mismatch_detection_recall >= 0.95 AND consumer_compliance >= 0.99 AND coverage = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义并版本管理由 `inc.lifecycle` 消费的事件严重性分类（SEV0–SEV3，待 RFC-2026-002） | reg.event-tax.01 | — |
| 定义并版本管理由 `chg.risk` 消费的变更类型分类 | reg.event-tax.02 | — |
| 定义并版本管理由 `emg.sop-lib` 消费的 SOP 类别分类 | reg.event-tax.03 | — |
| 定义并版本管理由 `chg.risk` 消费的维护窗口策略分类 | reg.event-tax.04 | — |
| 跨领域一致性校验：确保 `inc`、`chg`、`emg`、`obs` 引用相同的分类版本 | reg.event-tax.05 | reg.event-tax.01–04 |

---

### 层级 11.3: 资产与组件注册表
 /think

#### reg.component-tax — 组件类型注册表

> 基础设施组件类型的规范架构，包含容量指标指针。由 `cap.registry`、`svc.requirements` 和 `prv.pipeline` 使用。

| 层级 | 标准 |
|---|---|
| L1 | 组件类型架构文档化；手动列表。 |
| L2 | 可机器读取的组件类型定义，包含容量指标指针；由容量/交付使用；覆盖率 ≥ 0.80。 |
| L3 | 新组件类型注册强制作为门禁；与容量团队进行年度分类审查；覆盖率 ≥ 0.95。 |
| L4 | 组件类型漂移检测（部署了未注册类型的实例）召回率 ≥ 0.95；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 生产环境中的所有组件实例（与 `plt.cmdb` 交叉验证）。
**衰减窗口**: 365 天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `组件类型架构文档存在 AND 手动组件列表存在` | `可机器读取的定义 AND 由容量和交付使用 AND 覆盖率 ≥ 0.80` | `组件注册门禁激活 AND 与容量团队进行年度审查 AND 覆盖率 ≥ 0.95` | `组件类型漂移检测召回率 ≥ 0.95 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义组件类型架构（ECP/Cache/MQ/Server/DB/ES/USS/Business）并包含容量指标指针 | reg.component-tax.01 | — |
| 维护由 `cap.registry`、`svc.requirements` 和 `prv.pipeline` 使用的可机器读取的组件类型定义 | reg.component-tax.02 | reg.component-tax.01 |
| 强制新组件类型注册作为容量上云的门禁 | reg.component-tax.03 | reg.component-tax.02 |
| 与容量团队协调进行年度组件分类审查 | reg.component-tax.04 | reg.component-tax.02 |

#### reg.asset-relations — 资产关系架构

> 服务到组件及组件到基础设施的关系架构，自动从CMDB和IaC推导。根据v1.4权威矩阵，`reg.asset-relations`拥有*推导*图谱，连接`reg`声明的身份与`plt.cmdb`观测的实例状态。

| 层级 | 标准 |
|---|---|
| L1 | 服务到组件及组件到基础设施的关系架构文档化。 |
| L2 | 关系可从CMDB和IaC推导；新鲜度定义；覆盖率 ≥ 注册服务的0.70。 |
| L3 | 自动推导持续进行；关系新鲜度最大年龄 ≤ 24小时；漂移告警激活；覆盖率 ≥ 0.95。 |
| L4 | 关系完整性 ≥ 对比真实数据源的0.99；漂移至修正P95 ≤ 1小时；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有服务 × 组件类型（`reg.svc-catalog` 与 `reg.component-tax` 的笛卡尔积）。
**衰减窗口**: 180天。
**适用范围**: `全部`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `relationship_schema_doc_exists` | `derivable_from_cmdb_iac AND freshness_defined AND coverage >= 0.70` | `auto_derivation_continuous AND freshness_max_age_hours <= 24 AND drift_alerts_active AND coverage >= 0.95` | `completeness >= 0.99 AND drift_correction_p95_hours <= 1 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义服务到组件的关系架构 | reg.asset-relations.01 | reg.svc-catalog.01, reg.component-tax.01 |
| 定义组件到基础设施的关系架构 | reg.asset-relations.02 | reg.component-tax.01 |
| 从CMDB和IaC自动推导关系；持续对齐 | reg.asset-relations.03 | reg.asset-relations.01, reg.asset-relations.02, plt.cmdb.02 |
| 验证关系新鲜度（最大年龄）并触发漂移告警 | reg.asset-relations.04 | reg.asset-relations.03 |

## 领域 8: 平台工程与自助服务 (`plt`)

### 层 8.1: 自助服务基础设施门户
 /think

#### plt.idp — 内部开发者平台 (IDP)

> 用于常见基础设施请求的自助式平台：标准请求表单、自动路由、审批后完全自动化部署、标准路径模板。SRE 优先使用而非 SRE 工单队列。将执行委托给 `prv.pipeline` 和 `prv.portal`。

| 层级 | 标准 |
|---|---|
| L1 | 存在标准化的资源请求表单（数据库/消息队列/ECP/ALB/域名）。 |
| L2 | 自动路由到审批人；状态实时可见；定义 SLA；覆盖率 ≥ 60% 的标准资源类型。 |
| L3 | 审批后端到端完全自动化部署（无需手动 SRE 操作）；标准路径模板；IDP 与 CMDB/监控/成本工具集成；衡量重复性操作；覆盖率 ≥ 90%。 |
| L4 | 重复性操作占比 ≤ 0.50；零触部署率 ≥ 0.95；推荐接受率 ≥ 0.70；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有标准资源请求类型 (`reg.component-tax`)。  
**衰减窗口**: 180 天。  
**适用范围**: `selected`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `resource_request_forms_exist` | `auto_approver_routing AND real_time_status_visible AND sla_defined AND coverage >= 0.60` | `fully_automated_provisioning AND golden_path_templates_exist AND cmdb_monitoring_cost_integrated AND coverage >= 0.90` | `toil_pct <= 0.50 AND zero_touch_rate >= 0.95 AND recommendation_accept_rate >= 0.70 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为常见基础设施资源提供自助式请求表单 | plt.idp.01 | — |
| 根据资源类型和成本层级自动路由请求到审批人 | plt.idp.02 | plt.idp.01 |
| 审批后自动化完成端到端部署：无需手动 SRE 操作 | plt.idp.03 | plt.idp.02, prv.pipeline.06 |
| 实时向请求者展示请求状态 | plt.idp.04 | plt.idp.01 |
| 为每种资源类型定义并跟踪请求完成的 SLA | plt.idp.05 | plt.idp.04 |
| 提供标准路径模板：单次操作即可部署标准架构 | plt.idp.06 | plt.idp.03, prv.pipeline.06 |
| 将 IDP 与 CMDB 集成：自动注册每个部署的资源 | plt.idp.07 | plt.idp.03, plt.cmdb.01 |
| 将 IDP 与监控集成：自动注册每个部署的资源 | plt.idp.08 | plt.idp.03, svc.cluster.06 |
| 将 IDP 与成本工具集成：在资源创建时标记并归属性质 | plt.idp.09 | plt.idp.03, cap.cost.01 |
| 测量 SRE 重复性操作；目标：SRE 时间中 ≤ 50% 用于运营请求 | plt.idp.10 | plt.idp.03 |

---

### 第8.2层：CMDB & 服务目录

#### plt.cmdb — 配置管理数据库

> CMDB 作为生产环境中 *观测到* 的实例状态的操作权威数据源。根据 v1.4 权限矩阵，`plt.cmdb` 负责观测状态；`reg.*` 负责声明身份/分类；`reg.asset-relations` 负责推导图谱。

| 层级 | 标准 |
|---|---|
| L1 | 所有生产服务在 CMDB 中注册，包含所有者/层级/依赖关系。 |
| L2 | CMDB 通过 CI/CD 和 IaC 自动同步；自动检测过期记录；覆盖率 ≥ 70% 生产资源。 |
| L3 | CMDB 作为监控/容量/灾备的单一权威数据源；新记录触发自动注册 + 告警配置 + 容量基线；CMDB 覆盖率作为平台 SLO；覆盖率 ≥ 95%。 |
| L4 | 自动漂移修复率 ≥ 0.90；CMDB 记录准确率 ≥ 0.99（对比真实数据审计）；覆盖率 = 1.0。 |

**覆盖率分母**: 所有生产资源 — 计算/网络/存储 (`reg.asset-relations`)。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `all_prod_services_registered AND ownership_tier_deps_recorded` | `auto_sync_via_cicd_iac AND stale_record_detection_enabled AND coverage >= 0.70` | `cmdb_is_source_of_truth AND new_record_triggers_auto_enrollment AND cmdb_coverage_as_slo AND coverage >= 0.95` | `auto_drift_remediation_rate >= 0.90 AND cmdb_accuracy >= 0.99 AND coverage = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 在 CMDB 中注册所有生产服务，包含所有者、层级和依赖关系 | plt.cmdb.01 | reg.svc-catalog.01, reg.svc-tier.01, reg.svc-owner.01 |
| 通过部署流水线和 IaC 保持 CMDB 同步：禁止手动更新 | plt.cmdb.02 | plt.cmdb.01, chg.cicd.03 |
| 建立 CMDB 作为监控、容量和灾备规划的权威数据源 | plt.cmdb.03 | plt.cmdb.02 |
| 自动检测并标记过期 CMDB 记录 | plt.cmdb.04 | plt.cmdb.02 |
| 新 CMDB 记录触发自动监控、自动告警配置、自动容量基线 | plt.cmdb.05 | plt.cmdb.02, obs.infra.09, obs.alert-def.05 |
| 跟踪 CMDB 覆盖率和记录准确率作为平台 SLO | plt.cmdb.06 | plt.cmdb.04 |

---

### 层级 8.3: 需求与待办事项管理
 /think

#### plt.req — 需求生命周期

> SRE运营和产品需求通过同一待办事项列表进行流程化，具备一致的优先级评分、基于RCA的自动生成功能以及OKR对齐。

| 等级 | 标准 |
|---|---|
| L1 | 需求分类存在；集中式待办事项列表。 |
| L2 | 优先级评分模型一致应用；运维需求基于RCA分析自动生成。 |
| L3 | SRE运营需求与产品需求在冲刺计划中集成；版本管理关联；安全需求与合规审计周期集成；OKR对齐追踪。 |
| L4 | 优先级建议接受率 ≥ 0.70；跨领域模式召回率 ≥ 0.80；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有SRE运营和产品需求。  
**衰减窗口**：180天。  
**适用范围**：`all`。 **默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `需求分类存在 AND 集中式待办事项列表在Jira中` | `优先级评分模型存在 AND 运维需求基于RCA分析自动生成` | `SRE运营需求在冲刺计划中与产品需求集成 AND 版本管理关联 AND 安全需求与合规审计周期集成 AND OKR追踪存在` | `优先级建议接受率 >= 0.70 AND 模式召回率 >= 0.80 AND 覆盖率 >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 需求分类：用户 / 运维 / 安全 | plt.req.01 | — |
| 在Jira中维护集中式待办事项列表；所有需求以工单形式跟踪 | plt.req.02 | plt.req.01 |
| 在需求类型间一致应用优先级评分模型 | plt.req.03 | plt.req.02 |
| 从RCA分析结果自动生成运维需求 | plt.req.04 | plt.req.02, inc.rca.07 |
| 在冲刺计划中将SRE运营需求与产品需求集成 | plt.req.05 | plt.req.03 |
| 将版本管理与需求交付关联 | plt.req.06 | plt.req.02, chg.cicd.08 |
| 将安全需求与合规审计周期集成 | plt.req.07 | plt.req.02 |
| 跟踪OKR对齐：需求映射到团队级目标 | plt.req.08 | plt.req.03 |

## 领域 12: 部署与运维平台 (`prv`)

> 部署是一个持续的、多层技术流水线，服务于新服务接入（由 `svc.requirements` 驱动）和持续运维。v1.3 将其从已弃用的 `svc.bootstrap` 以及 `plt.idp`（现将执行委托至此）中分离出来。

### 层 12.1: 资源部署流水线
 /think

#### prv.pipeline — 多层资源编排

> 从声明式资源清单执行各层（计算、网络、存储、中间件、数据）资源编排的技术流水线，具备幂等性与可复现的IaC能力。

| 层级 | 标准 |
|---|---|
| L1 | 至少2层具备IaC模板；跨层手动编排。 |
| L2 | 所有5层均具备IaC模板；流水线从单一资源清单跨层编排；资源配置记录于CMDB；覆盖率 ≥ 0.60。 |
| L3 | 跨层流水线具备事务性（全成功或全回滚）；编排具备幂等性；各层状态在运维门户可见；覆盖率 ≥ 0.90。 |
| L4 | TTFD（首次编排时间）p95 ≤ 24小时；零触编排率 ≥ 0.95；编排错误自动修复率 ≥ 0.80；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有5个资源层的资源配置请求 (`reg.component-tax`)。  
**衰减窗口**: 180天。  
**适用范围**: `selected`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `iac_templates_for_at_least_two_layers AND manual_cross_layer_orchestration` | `iac_templates_for_all_five_layers AND single_bill_orchestration AND cmdb_audit_trail AND coverage >= 0.60` | `cross_layer_transactional AND idempotent_provisioning AND portal_status_visible AND coverage >= 0.90` | `ttfd_p95_hours <= 24 AND zero_touch_rate >= 0.95 AND auto_remediation_rate >= 0.80 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 为计算层提供IaC模板 (VMs, 容器, 主机) | prv.pipeline.01 | reg.component-tax.01 |
| 为网络层提供IaC模板 (VPC, 子网, ALB/NLB, 域名) | prv.pipeline.02 | reg.component-tax.01 |
| 为存储层提供IaC模板 (块存储, 对象存储, 文件存储) | prv.pipeline.03 | reg.component-tax.01 |
| 为中间件层提供IaC模板 (消息队列, 缓存, 搜索) | prv.pipeline.04 | reg.component-tax.01 |
| 为数据层提供IaC模板 (数据库, 模式, 副本) | prv.pipeline.05 | reg.component-tax.01 |
| 从单一资源清单执行跨层编排 | prv.pipeline.06 | prv.pipeline.01–05 |
| 实现跨层编排事务性：全成功或全回滚 | prv.pipeline.07 | prv.pipeline.06 |
| 在CMDB记录所有编排资源并保留完整审计轨迹 | prv.pipeline.08 | prv.pipeline.06, plt.cmdb.01 |
| 实现编排幂等性：重复执行收敛至声明状态 | prv.pipeline.09 | prv.pipeline.06 |

#### prv.lifecycle — 资源生命周期操作

> 对现有资源进行标准化的生命周期操作 —— 扩展、修改、替换、退役 —— 以系统工作流形式暴露。v1.4 添加了 24 小时内资源浪费检测（B3 决议：替代 v1.2 `svc.bootstrap.04` TBD）。

| 层级 | 标准 |
|---|---|
| L1 | 按资源类型记录退役流程；手动执行。 |
| L2 | 扩展 / 修改 / 退役作为系统工作流暴露，覆盖至少 5 层资源中的 2 层；覆盖率 ≥ 0.50。 |
| L3 | 生命周期工作流覆盖全部 5 层；与 CMDB 和 `reg.svc-catalog` 自动对齐；孤儿资源检测启用；24 小时内资源浪费检测；覆盖率 ≥ 0.90。 |
| L4 | 生命周期事件 P95 ≤ 2 小时；孤儿资源检测精度 ≥ 0.95；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有可执行生命周期操作的资源。
**衰减窗口**: 180 天。
**适用范围**: `selected`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `decommission_procedure_documented_per_type AND manual_execution` | `lifecycle_workflows_for_at_least_two_layers AND coverage >= 0.50` | `lifecycle_workflows_all_five_layers AND auto_reconcile_after_event AND orphan_detection_active AND resource_waste_detection_active AND coverage >= 0.90` | `lifecycle_event_p95_hours <= 2 AND orphan_detection_precision >= 0.95 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 为每个资源层暴露资源扩展的自助化工作流 | prv.lifecycle.01 | prv.pipeline.06 |
| 以差异预览形式暴露资源修改工作流 | prv.lifecycle.02 | prv.lifecycle.01 |
| 以切换计划形式暴露资源替换工作流 | prv.lifecycle.03 | prv.lifecycle.01 |
| 以显式确认门禁形式暴露资源退役工作流 | prv.lifecycle.04 | prv.lifecycle.01 |
| 将所有生命周期事件自动对齐至 CMDB 和服务目录 | prv.lifecycle.05 | prv.lifecycle.01–04, plt.cmdb.02 |
| 从不完整退役中检测孤儿资源；提供清理入口 | prv.lifecycle.06 | prv.lifecycle.04, reg.asset-relations.03 |
| 24 小时内检测资源浪费（替代 v1.2 `svc.bootstrap.04`）（NEW v1.4） | prv.lifecycle.07 | prv.lifecycle.06, cap.inspect.03 |

---

### 层 12.2: 运维平台操作界面
 /think

#### prv.portal — 操作门户

> 所有资源级操作的单一操作界面。所有操作均通过门户进行，因此授权 (`prv.permissions`)、审计和工作流统一适用。替代临时SSH/CLI访问。

| 等级 | 标准 |
|---|---|
| L1 | 至少一个资源层存在集中式操作门户；其余资源层允许SSH / 直接CLI访问。 |
| L2 | 门户覆盖所有5个资源层；临时CLI访问对常规操作已弃用；所有操作均被审计；覆盖率 ≥ 0.60。 |
| L3 | 手动审批建模为门户工作流步骤（非IM消息外的渠道）；状态可端到端追溯；CLI/SSH绕过操作记录并每月审核；覆盖率 ≥ 0.90。 |
| L4 | 门户操作可用性 ≥ 0.999；CLI/SSH绕过率 < 0.05；可视化工作流编排可操作；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有5个资源层的资源级操作动作。
**衰减窗口**: 90天。
**适用范围**: `selected`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `portal_exists_for_at_least_one_layer AND cli_ssh_tolerated_elsewhere` | `portal_covers_all_five_layers AND cli_deprecated_for_routine AND every_action_audited AND coverage >= 0.60` | `manual_approvals_modeled_as_workflow_steps AND end_to_end_status_traceable AND cli_bypass_logged_and_reviewed AND coverage >= 0.90` | `portal_availability >= 0.999 AND cli_ssh_bypass_rate < 0.05 AND visual_workflow_composition_active AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为所有资源级操作提供单一操作门户（UI + API） | prv.portal.01 | — |
| 通过门户展示所有5个资源层 | prv.portal.02 | prv.portal.01, prv.pipeline.06 |
| 将手动审批建模为门户工作流步骤，包含状态和审计 | prv.portal.03 | prv.portal.01 |
| 在审计日志中记录所有门户操作，包含操作者、时间戳、操作前后状态 | prv.portal.04 | prv.portal.01 |
| 弃用临时CLI/SSH进行常规操作；每月记录并审核残留绕过操作 | prv.portal.05 | prv.portal.04 |
| 暴露门户API用于自动化、技能驱动的标准操作流程及与自助化流程集成 | prv.portal.06 | prv.portal.01 |

---

### 层 12.3: 操作授权

#### prv.permissions — 资源上的操作权限

> 操作层上 *谁可以在哪些资源上执行哪些操作* 的授权模型。与 `sec.iam`（身份 / 登录）不同。v1.4 扩展了授权执行范围，超出门户入口点，并新增应急破窗流程。

| 层级 | 标准 |
|---|---|
| L1 | 基于角色的权限矩阵文档化；通过惯例应用。 |
| L2 | 权限模型由操作门户强制执行；角色分配与服务所有权（`reg.svc-owner`）绑定；操作类型覆盖率 ≥ 0.60。 |
| L3 | 权限模型版本化；特权操作权限授予需审批；定期权限审计；资源层下游强制执行（不仅限于门户）；覆盖率 ≥ 0.90。 |
| L4 | 特权操作覆盖率 = 1.0；声明权限与实际权限的权限漂移召回率 ≥ 0.95；特权操作权限新鲜度 ≤ 90 天；应急破窗流程含过期时间 + 操作后审查；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有操作类型 × 资源类型。  
**衰减窗口**: 90 天。  
**适用范围**: `selected`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `role_permission_matrix_doc_exists AND convention_based_enforcement` | `portal_enforces_permissions AND ownership_drives_role_assignment AND coverage >= 0.60` | `permission_model_versioned AND privileged_grant_requires_approval AND periodic_audit_executed AND downstream_resource_enforcement AND coverage >= 0.90` | `privileged_action_coverage = 1.0 AND permission_drift_recall >= 0.95 AND grant_freshness_max_days <= 90 AND breakglass_workflow_active AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义基于角色的权限矩阵：操作 × 资源类型 × 角色 | prv.permissions.01 | reg.component-tax.01 |
| 在操作门户入口点强制执行权限检查 | prv.permissions.02 | prv.permissions.01, prv.portal.01 |
| 将角色分配绑定至服务所有权记录 | prv.permissions.03 | prv.permissions.02, reg.svc-owner.01 |
| 特权资源操作权限授予需审批流程 | prv.permissions.04 | prv.permissions.02 |
| 定期审计权限授予；标记过期或孤儿权限 | prv.permissions.05 | prv.permissions.04 |
| 检测声明权限与实际访问权限的漂移 | prv.permissions.06 | prv.permissions.02 |
| 在 CLI/CI-CD/API/云控制台路径上资源层下游强制执行（新增 v1.4） | prv.permissions.07 | prv.permissions.02 |
| 运行含过期时间 + 操作后强制审查的应急破窗流程（新增 v1.4） | prv.permissions.08 | prv.permissions.07 |

## 领域 13: 知识与文档 (`kb`)  *(NEW v1.4)*

> **为什么这个领域存在。** 知识工件分散在 `emg.sop-lib`（标准操作流程）、`inc.oncall.03/07` 和 `rel.dr.02`（操作手册）、`inc.rca.04` 和 `inc.postmortem.04`（复盘）中。缺乏跨语料库搜索、知识图谱、文档健康监控以及为大型语言模型消费准备的 RAG 准备基底。过期文档是操作衰减的主要指标；目录中其他部分的 AI-接受门禁均隐含依赖高质量的知识库。`kb` 使两者都成为首要事项。

### 层 13.1: 编写与生命周期

#### kb.authoring — 标准与模板编写

> 按文档类型（SOP、Runbook、故障复盘、ADR、设计文档、入职指南）制定模板，包含必填字段模式、同行评审流程及在编写时分配所有权。

| 层级 | 标准 |
|---|---|
| L1 | 文档类型目录存在；至少为2种文档类型制定模板。 |
| L2 | 所有主要文档类型标准化模板；每种类型必填字段模式；强制执行同行评审流程；编写时分配所有权；新文档覆盖率 ≥ 0.60。 |
| L3 | CI 门禁：缺少必填字段模式阻止发布；模板版本化并变更管理；AI 辅助起草可用且强制人工审核；覆盖率 ≥ 0.90。 |
| L4 | AI 起草接受率 ≥ 0.50 且盲样评审者一致性 ≥ 0.80；模板漂移检测激活；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有新编写的运营文档。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `doc_type_catalog_exists AND templates_for_at_least_two_types` | `standardized_templates_all_major_types AND required_field_schema AND peer_review_workflow AND ownership_at_authoring AND coverage >= 0.60` | `ci_gate_missing_fields_blocks_publish AND templates_versioned AND ai_assisted_drafting_with_review AND coverage >= 0.90` | `ai_draft_acceptance >= 0.50 AND blind_sample_reviewer_agreement >= 0.80 AND template_drift_detection_active AND coverage >= 0.99` |

| 能力 | ID | 依赖项 |
|---|---|---|
| 定义文档类型目录（SOP / Runbook / 故障复盘 / ADR / 设计文档 / 入职指南），并为每种类型制定必填字段模式 | kb.authoring.01 | — |
| 按文档类型标准化模板；版本控制 | kb.authoring.02 | kb.authoring.01 |
| 强制执行发布前同行评审；记录评审轨迹 | kb.authoring.03 | kb.authoring.02 |
| 在编写时分配所有权（服务 × 团队）；绑定至 `reg.svc-owner` | kb.authoring.04 | kb.authoring.02, reg.svc-owner.01 |
| CI 门禁：缺少必填字段模式阻止发布 | kb.authoring.05 | kb.authoring.02 |
| 提供 AI 辅助起草，强制人工审核及引用 | kb.authoring.06 | kb.authoring.02, kb.rag.03 |

#### kb.lifecycle — 文档生命周期与所有权对齐

> 包含文档生命周期状态（草稿 / 发布 / 衰减 / 弃用 / 归档）的评审周期、弃用流程及与 `reg.svc-owner` 的所有权对齐机制。将文档视为衰减资产，与框架对能力评级的处理方式保持一致。

| 层级 | 标准 |
|---|---|
| L1 | 按文档类型记录评审周期；按文档记录所有权。 |
| L2 | 定义文档生命周期状态；强制执行评审周期；覆盖率 ≥ 0.60 的文档。 |
| L3 | 评审周期结束后自动转入 `Decaying` 状态；弃用流程包含替代文档关联；与 `reg.svc-owner` 对齐所有权并触发漂移告警；覆盖率 ≥ 0.90。 |
| L4 | 文档新鲜度最大年龄 ≤（评审周期 × 1.1）的滚动 90 天内；所有权缺口召回率 ≥ 0.95；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有已发布操作文档。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `评审周期记录 AND 所有权记录` | `生命周期状态定义 AND 评审周期强制执行 AND 覆盖率 ≥ 0.60` | `自动转入 Decaying 状态 AND 弃用流程包含替代文档 AND 所有权对齐 AND 覆盖率 ≥ 0.90` | `新鲜度在评审周期 10% 范围内 AND 所有权缺口召回率 ≥ 0.95 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 定义按文档类型评审周期（例如：操作手册 90 天，ADR 365 天） | kb.lifecycle.01 | kb.authoring.01 |
| 定义文档生命周期状态：草稿 / 发布 / 衰减 / 弃用 / 归档 | kb.lifecycle.02 | kb.lifecycle.01 |
| 评审周期结束后自动将文档转入 `Decaying` 状态 | kb.lifecycle.03 | kb.lifecycle.02 |
| 运行包含替代文档关联的弃用流程 | kb.lifecycle.04 | kb.lifecycle.02 |
| 与 `reg.svc-owner` 对齐文档所有权；标记缺口 | kb.lifecycle.05 | kb.lifecycle.02, reg.svc-owner.03 |
| 归档过时文档但不丢弃 URL（HTTP 重定向至替代文档） | kb.lifecycle.06 | kb.lifecycle.04 |

---

### 层级 13.2: 可发现性

#### kb.search — 跨语料库搜索

> 在所有运营知识语料库（SOPs、runbooks、postmortems、ADR、维基、设计文档）中实现统一搜索，具备可衡量的质量。没有良好的搜索，知识投入会蒸发：文档存在，但在关键时刻无人找到。

| 层级 | 标准 |
|---|---|
| L1 | 每个语料库的搜索独立存在（运行手册搜索、故障复盘搜索、维基搜索）。 |
| L2 | 跨语料库搜索，统一相关性排序；结果中每个语料库归属明确；覆盖率 ≥ 0.60。 |
| L3 | 搜索嵌入到运营界面（告警页面、故障时间线、服务仪表板、值班UI）；前k点击率跟踪；覆盖率 ≥ 0.90。 |
| L4 | 搜索p95延迟 < 500 ms；前3接受率 ≥ 0.70（季度审核的标记查询集）；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有运营知识语料库。  
**衰减窗口**: 90天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `per_corpus_search_exists` | `cross_corpus_search_unified AND per_corpus_attribution AND coverage >= 0.60` | `search_embedded_in_operational_surfaces AND top_k_click_through_tracked AND coverage >= 0.90` | `search_p95_latency_ms < 500 AND top3_accept_rate >= 0.70 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 将所有运营知识语料库聚合到跨语料库搜索中 | kb.search.01 | kb.authoring.02 |
| 实现统一相关性排序，并在结果中标明来源语料库 | kb.search.02 | kb.search.01 |
| 将搜索嵌入告警页面（按告警 ID、服务、症状检索） | kb.search.03 | kb.search.01, obs.alert-def.05 |
| 将搜索嵌入故障时间线和服务仪表板 | kb.search.04 | kb.search.01, obs.dash.03 |
| 维护标注查询集；按季度审计 top-k 接受率 | kb.search.05 | kb.search.02 |
| 将 p95 搜索延迟作为知识管理 SLO 跟踪 | kb.search.06 | kb.search.01 |

---

#### kb.graph — 知识图谱

> 知识图谱连接文档 ↔ 服务 ↔ 告警 ↔ 故障 ↔ 组件。作为 `obs.topo`（运行时拓扑）和 `reg.asset-relations`（声明式关系）的结构化对应物——覆盖这两个图谱未涵盖的 *文档* 图谱。

| 层级 | 标准 |
|---|---|
| L1 | 手动映射服务与文档的关系。 |
| L2 | 文档到服务的映射通过文档元数据 + `reg.svc-catalog` 自动生成；告警到操作手册的关联已通过 `obs.alert-sop` 提供；文档覆盖率 ≥ 0.70。 |
| L3 | 自动关联文档 ↔ 服务 ↔ 告警 ↔ 故障 ↔ 最近变更；从任意服务可导航至所有关联文档；孤儿文档检测启用；覆盖率 ≥ 0.90。 |
| L4 | 图谱完整性 ≥ 0.95（基于权威数据源审计）；孤儿文档检测召回率 ≥ 0.90；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有运营文档 × 相关服务 / 告警 / 故障。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_doc_service_mapping_exists` | `doc_to_service_mapping_auto_derived AND alert_runbook_linkage_via_alert_sop AND coverage >= 0.70` | `auto_linking_across_doc_service_alert_incident AND navigation_surfaces_linked_docs AND orphan_doc_detection_active AND coverage >= 0.90` | `graph_completeness >= 0.95 AND orphan_doc_recall >= 0.90 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义知识图谱 schema（文档 ↔ 服务 ↔ 告警 ↔ 故障边） | kb.graph.01 | kb.authoring.02, reg.svc-catalog.01 |
| 从文档元数据自动生成文档到服务映射 | kb.graph.02 | kb.graph.01, kb.authoring.04 |
| 通过 `obs.alert-sop` 自动关联操作手册到告警类型 | kb.graph.03 | kb.graph.02, obs.alert-sop.01 |
| 自动关联复盘到故障及受影响服务 | kb.graph.04 | kb.graph.02, inc.postmortem.04 |
| 从任意服务提供图谱感知导航至所有关联文档 | kb.graph.05 | kb.graph.03, kb.graph.04 |
| 检测孤儿文档（无服务 / 告警 / 故障关联）；标记待审核 | kb.graph.06 | kb.graph.05 |

---

### 层级 13.3: 质量 & RAG-就绪性
 /think

#### kb.health — 文档健康度

> 知识库的持续健康监控 —— 陈旧、链接失效、矛盾检测、所有权缺口。陈旧文档是操作衰减的主要指标；此能力在故障MTTR回归之前使这种衰减变得可见。

| 级别 | 标准 |
|---|---|
| L1 | 定期周期性手动文档健康度审查。 |
| L2 | 针对每类文档的自动陈旧检测；链接失效扫描（内部 + 外部）；覆盖率 ≥ 0.60。 |
| L3 | 跨文档检测矛盾（相同操作描述不同；仍被引用的已弃用操作）；服务仪表盘中的文档健康度评分；自动工单创建；覆盖率 ≥ 0.90。 |
| L4 | 在标记数据集上矛盾检测召回率 ≥ 0.80；陈旧到修复的P95 ≤ 30天；文档健康度到故障MTTR的相关性追踪；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有已发布的操作文档。  
**衰减窗口**: 90天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_doc_health_review_cadence_exists` | `auto_staleness_detection AND link_rot_scanning AND coverage >= 0.60` | `contradiction_detection_active AND doc_health_score_per_service AND auto_ticket_on_degradation AND coverage >= 0.90` | `contradiction_detection_recall >= 0.80 AND staleness_to_remediation_p95_days <= 30 AND doc_health_mttr_correlation_tracked AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 扫描陈旧文档（最后修改时间超过审查周期阈值） | kb.health.01 | kb.lifecycle.03 |
| 检测链接失效：内部和外部链接失效 | kb.health.02 | kb.search.01 |
| 检测跨文档矛盾（相同操作描述不同） | kb.health.03 | kb.search.01, kb.rag.02 |
| 在服务仪表盘中展示每项服务的文档健康度评分 | kb.health.04 | kb.health.01, kb.health.02, obs.dash.04 |
| 健康度评分下降时自动创建工单以进行修复 | kb.health.05 | kb.health.04, plt.req.02 |
| 将文档健康度到故障MTTR的相关性作为结果指标追踪 | kb.health.06 | kb.health.04, inc.lifecycle.07 |

#### kb.rag — RAG-Ready 知识库

> 为LLM / RAG消费而整理的知识库：结构化片段、嵌入管道、针对带标签QA集的检索评估、来源引用强制执行、幻觉率审计。目录中每个AI接受门禁的隐含依赖基础。

| 层级 | 标准 |
|---|---|
| L1 | 知识库可导出为LLM可读格式（markdown / 结构化片段）。 |
| L2 | 嵌入管道运行；按文档生成片段；跟踪嵌入新鲜度；覆盖 ≥ 0.60 的运营知识库。 |
| L3 | 在带标签QA集上评估检索；嵌入新鲜度最大年龄 ≤ 7天；RAG输出引用来源文档并可追溯URI；覆盖 ≥ 0.90。 |
| L4 | 在带标签QA集上检索前3准确率 ≥ 0.85（季度审计）；幻觉率（引用声明未在源中） ≤ 0.05；覆盖 ≥ 0.99。 |

**覆盖率分母**: 所有用于AI消费的运营知识库。  
**衰减窗口**: 60天（因嵌入漂移较快而更严格）。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `知识库可导出为LLM可读格式` | `嵌入管道运行 AND 片段生成 AND 嵌入新鲜度跟踪 AND 覆盖 ≥ 0.60` | `在带标签QA集上评估检索 AND 嵌入新鲜度最大年龄 ≤ 7天 AND RAG输出引用来源 AND 覆盖 ≥ 0.90` | `检索前3准确率 ≥ 0.85 AND 幻觉率 ≤ 0.05 AND 覆盖 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 将所有运营知识库导出为LLM可读的结构化格式 | kb.rag.01 | kb.authoring.02 |
| 使用带版本的模型和可复现的片段运行嵌入管道 | kb.rag.02 | kb.rag.01 |
| 跟踪嵌入新鲜度最大年龄作为RAG SLO | kb.rag.03 | kb.rag.02 |
| 维护带标签QA评估集；季度审计检索准确率 | kb.rag.04 | kb.rag.02 |
| 强制所有RAG输出引用来源；要求可追溯URI | kb.rag.05 | kb.rag.04 |
| 在滚动样本上审计幻觉率（引用声明未在源中） | kb.rag.06 | kb.rag.05 |

## 领域 14: 业务健康映射 (`biz`)  *(NEW v1.4)*

> **为何存在此领域。** 目录对基础设施、服务和可靠性进行了评级，但缺乏将技术 SLO 变动与业务成果横向关联的层级。`rel.slo.09`（“将 SLO 与业务成果关联”）被埋藏在技能粒度中。在缺乏业务价值主干的情况下，无法在业务仪表盘上体现的 SRE 工作会在预算压力下优先被削减，而“30 分钟内损失了$X”与“MTTR 为 30 分钟”会产生截然不同的影响。组织级 NOC（网络运维中心）已在公司层面对技术 ↔ 业务 SLO 进行对齐；`biz` 对各工作空间的对齐情况进行编码和评级。

### 层 14.1: 服务-结果映射

#### biz.metric-map — 服务到业务指标的映射

> 每个 T0/T1 服务均需映射到一个命名的业务指标（GMV、交易量、留存率等）。该映射机制可将技术 SLO 变动转化为业务影响，反之亦然。

| 层级 | 标准 |
|---|---|
| L1 | 手动映射文档；至少一个 T0 服务具有命名的业务指标。 |
| L2 | 映射由 NOC 拥有；覆盖率 ≥ 60% 的 T0/T1 服务；映射版本化。 |
| L3 | 尽可能通过产品分类法自动推导映射；与产品 + 财务团队季度评审；覆盖率 ≥ 90% 的 T0/T1 服务。 |
| L4 | 映射准确性通过故障后业务影响现实验证；新鲜度 ≤ 30 天；覆盖率 = 100% 的 T0/T1 服务，≥ 80% 的 T2 服务。 |

**覆盖率分母**: 所有 T0/T1 服务在 `reg.svc-tier` 中。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_mapping_document_exists AND at_least_one_t0_mapped` | `mapping_owned_by_noc AND versioned AND coverage_t0t1 >= 0.60` | `mapping_auto_derived_where_possible AND quarterly_review_with_product_finance AND coverage_t0t1 >= 0.90` | `mapping_accuracy_validated_post_incident AND freshness_max_age_days <= 30 AND t0t1_coverage = 1.0 AND t2_coverage >= 0.80` |

| 技能 | ID | 需要 |
|---|---|---|
| 与 NOC 合作定义业务指标分类法 | biz.metric-map.01 | — |
| 将 T0 服务映射到业务指标；文档化归属方法 | biz.metric-map.02 | biz.metric-map.01, reg.svc-tier.01 |
| 将 T1 服务映射到业务指标 | biz.metric-map.03 | biz.metric-map.02 |
| 版本管理映射；要求映射变更审批 | biz.metric-map.04 | biz.metric-map.03 |
| 通过故障后业务影响数据验证映射准确性 | biz.metric-map.05 | biz.metric-map.04, inc.postmortem.02 |

#### biz.health-dash — 实时业务健康仪表盘

> 实时业务指标摄入与仪表盘与技术 SLO 仪表盘的结合。让领导层和值班人员能够回答“业务当前是否健康？”——而非“系统当前是否健康？”

| 层级 | 标准 |
|---|---|
| L1 | 手动业务健康仪表盘存在；每日/每周刷新。 |
| L2 | 实时业务指标摄入；按 T0 服务仪表盘；覆盖率 ≥ 0.70 T0。 |
| L3 | 技术 SLO 与业务指标联合视图；事故期间可观察到自动关联；覆盖率 ≥ 0.90 T0/T1。 |
| L4 | 刷新延迟 ≤ 5 分钟；SLO 变动与业务指标的斯皮尔曼相关系数 ≥ 0.70；覆盖率 ≥ 0.99 T0/T1。 |

**覆盖率分母**：所有具有映射业务指标的 T0/T1 服务。  
**衰减窗口**：90 天。  
**适用范围**：`org-only`（一个仪表盘，非按平台）。  
**默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_business_health_dashboard_exists` | `realtime_business_metric_ingestion AND per_t0_dashboard AND t0_coverage >= 0.70` | `joint_slo_business_view AND auto_correlation_visible AND t0t1_coverage >= 0.90` | `refresh_latency_minutes <= 5 AND slo_business_correlation_spearman >= 0.70 AND t0t1_coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 构建实时业务指标摄入流水线 | biz.health-dash.01 | biz.metric-map.02 |
| 发布每服务业务健康仪表盘 | biz.health-dash.02 | biz.health-dash.01 |
| 在单一仪表盘上展示技术 SLO 与业务指标联合视图 | biz.health-dash.03 | biz.health-dash.02, rel.slo.04 |
| 在事故时间线中展示 SLO-业务相关性 | biz.health-dash.04 | biz.health-dash.03, inc.lifecycle.07 |
| 将刷新延迟作为 `biz` SLO 追踪 | biz.health-dash.05 | biz.health-dash.02 |

---

### 层 14.2：影响量化

#### biz.incident-impact — 业务影响量化

> 量化故障对业务单元的影响（收入、受影响用户、丢失交易）——不仅限于错误预算消耗。当仅靠MTTR无法传达严重性时，指标领导层关注的指标。

| 级别 | 标准 |
|---|---|
| L1 | P1/P2（SEV0/SEV1）故障复盘包含定性业务影响声明。 |
| L2 | SEV0/SEV1需具备定量业务影响字段；尽可能从`biz.metric-map`自动计算。 |
| L3 | 影响与错误预算消耗相关联；季度呈现跨故障影响模式；SEV0/SEV1覆盖率≥0.90。 |
| L4 | 自动量化精度≥0.80（经财务验证的故障后真实值）；SEV0/SEV1覆盖率=1.0。 |

**覆盖率分母**: 所有SEV0/SEV1故障。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `qualitative_impact_statement_required_for_sev0sev1` | `quantitative_impact_required AND auto_compute_where_possible` | `impact_correlated_with_error_budget AND quarterly_pattern_review AND sev0sev1_coverage >= 0.90` | `auto_quantification_precision >= 0.80 AND sev0sev1_coverage = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 每个SEV0/SEV1故障复盘需包含定性业务影响声明 | biz.incident-impact.01 | inc.postmortem.01 |
| SEV0/SEV1故障需具备定量业务影响字段 | biz.incident-impact.02 | biz.incident-impact.01, biz.metric-map.02 |
| 故障期间从业务指标管道自动计算影响 | biz.incident-impact.03 | biz.incident-impact.02, biz.health-dash.01 |
| 每个故障将影响与错误预算消耗相关联 | biz.incident-impact.04 | biz.incident-impact.02, rel.slo.05 |
| 季度呈现跨故障影响模式 | biz.incident-impact.05 | biz.incident-impact.04, inc.postmortem.05 |

---

### Layer 14.3: 业务感知运维

#### biz.change-calendar — 业务周期感知的变更窗口

> 停止在业务关键事件（薪资发放、高峰购物时段、监管周期）周边的部署和高风险变更。目录中已有变更窗口（`chg.risk`）；`biz.change-calendar` 增加了业务周期感知能力。

| 级别 | 标准 |
|---|---|
| L1 | 手动维护业务关键日期列表。 |
| L2 | 变更窗口策略引用业务日历；覆盖率 ≥ 0.70 的高风险变更。 |
| L3 | 业务关键窗口期间自动阻止高风险变更；窗口前通知机制；覆盖率 ≥ 0.95。 |
| L4 | 自动建议替代窗口；窗口跳过率（尽管日历仍推送变更）< 0.05 并经业务审批；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有高风险变更（按 `chg.risk` 定义）。
**衰减窗口**: 180 天。
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_business_critical_date_list_exists` | `change_window_policy_references_business_calendar AND coverage >= 0.70` | `auto_block_high_risk_during_business_windows AND pre_window_notification AND coverage >= 0.95` | `auto_suggest_alternative_windows AND window_skip_rate < 0.05 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 维护业务关键日期列表（薪资发放、高峰购物、监管） | biz.change-calendar.01 | — |
| 将业务日历集成到 `chg.risk` 变更窗口策略中 | biz.change-calendar.02 | biz.change-calendar.01, chg.risk.02 |
| 业务关键窗口期间自动阻止高风险变更 | biz.change-calendar.03 | biz.change-calendar.02 |
| 向受影响团队发送窗口前通知 | biz.change-calendar.04 | biz.change-calendar.03 |
| 当日历阻断时自动建议替代部署窗口 | biz.change-calendar.05 | biz.change-calendar.04 |

#### biz.outcome-trace — 技术SLO ↔ 业务 KPI关联

> 测量SLO波动与业务结果波动之间的关联性。可靠性工作的信号，表明其是否真正推动了业务发展。

| 级别 | 标准 |
|---|---|
| L1 | 定期手动分析SLO与业务关联性。 |
| L2 | 每月自动关联分析；按T0服务跟踪每项服务关联性。 |
| L3 | 根据业务关联性调整SLO；与产品季度评审；覆盖率 ≥ 0.90 T0/T1。 |
| L4 | 实时关联性跟踪；基于关联性的SLO目标建议；建议接受率 ≥ 0.50；覆盖率 ≥ 0.99 T0/T1。 |

**覆盖率分母**: 所有已映射业务指标的T0/T1服务。  
**衰减窗口**: 90天。  
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `periodic_manual_correlation_analysis_exists` | `automated_correlation_monthly AND per_t0_correlation_tracked` | `slo_updates_informed_by_correlation AND quarterly_review_with_product AND t0t1_coverage >= 0.90` | `realtime_correlation_tracking AND recommendation_accept_rate >= 0.50 AND t0t1_coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 运行定期SLO与业务关联分析 | biz.outcome-trace.01 | biz.health-dash.03, rel.slo.05 |
| 按T0服务自动化每月关联分析 | biz.outcome-trace.02 | biz.outcome-trace.01 |
| 以关联性证据指导SLO目标调整 | biz.outcome-trace.03 | biz.outcome-trace.02, rel.slo.08 |
| 发布关联性退化实时告警 | biz.outcome-trace.04 | biz.outcome-trace.02 |
| 跟踪关联性建议接受率作为结果指标 | biz.outcome-trace.05 | biz.outcome-trace.03 |

## 领域 15: AIOps (`aio`)  *(NEW v1.4)*

> **为什么存在此领域。** 人工智能在 L4 网关的不相关能力中分散存在（如复盘 AI-draft、告警 SOP 推荐、日志质量自动校正）。使这些网关实际运作的学科——提示工程管理、模型评估、漂移监控、兜底策略——此前没有归属。没有 `aio`，框架可以收集人工智能指标，但缺乏产生优质人工智能的工程实践。`kb.rag` 提供了 *基础架构*；`aio` 提供了 *应用层*。
>
> **依赖网关。** `aio.*` L1 等级要求 `kb.rag` ≥ L2（没有标签化语料库，就无从评估）。

### 层 15.1: 模型工程

#### aio.prompt — 提示工程管理

> 提示版本控制、测试、变更管理。提示即代码；应像对待代码一样对待提示。

| 层级 | 标准 |
|---|---|
| L1 | 提示内联在代码中；在代码审查时进行人工审核。 |
| L2 | 提示在注册表中进行版本控制；提示注册表可查询；覆盖率 ≥ 0.60 AI 驱动的门禁。 |
| L3 | 提示变更需通过 CI 评估门禁（针对标记集）；支持 A/B 测试；覆盖率 ≥ 0.90。 |
| L4 | 自动检测提示回归；在推广前强制执行基线评估门禁；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 全部驱动 AI 接受门禁的提示。
**衰减窗口**: 90 天。
**适用范围**: `selected`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `提示内联在代码中 AND 代码变更时进行审查` | `提示在注册表中版本控制 AND 可查询 AND 覆盖率 ≥ 0.60` | `提示变更通过 CI 评估门禁 AND 支持 A/B 测试 AND 覆盖率 ≥ 0.90` | `提示回归自动检测 AND 基线评估门禁强制执行 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 定义提示注册表架构（版本、所有者、目标能力、评估集） | aio.prompt.01 | — |
| 管理所有生产环境提示的版本 | aio.prompt.02 | aio.prompt.01 |
| 对标记集运行提示变更 CI 评估门禁 | aio.prompt.03 | aio.prompt.02, aio.eval.02 |
| 支持生产环境中提示变体的 A/B 测试 | aio.prompt.04 | aio.prompt.03 |
| 部署后自动检测提示回归 | aio.prompt.05 | aio.prompt.04 |

#### aio.eval — 模型评估流水线

> 每个AI驱动能力的标记评估集，每次模型/提示变更时执行评估，CI门禁阻止回归。使“L4 AI验收 ≥ 0.50”可信的规范。

| 级别 | 标准 |
|---|---|
| L1 | 临时模型评估。 |
| L2 | 每个AI驱动能力的标记评估集；每次模型/提示变更时运行。 |
| L3 | CI门禁阻止回归；评估集新鲜度 < 90天；覆盖率 ≥ 0.90 AI驱动门禁。 |
| L4 | 自动评估集增强；评估覆盖率 ≥ 0.99；评估结果与生产结果相关性 ≥ 0.80。 |

**覆盖率分母**: 目录中的所有AI驱动门禁。  
**衰减窗口**: 90天。  
**适用范围**: `selected`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `ad_hoc_evaluation` | `labeled_eval_set_per_capability AND runs_on_change` | `ci_gate_blocks_regression AND eval_set_freshness_days < 90 AND coverage >= 0.90` | `auto_eval_set_augmentation AND coverage >= 0.99 AND eval_vs_prod_correlation >= 0.80` |

| 技能 | ID | 需要 |
|---|---|---|
| 维护每个AI驱动能力的标记评估集 | aio.eval.01 | kb.rag.04 |
| 每次模型或提示变更时运行评估 | aio.eval.02 | aio.eval.01 |
| 在评估回归时门禁CI流水线 | aio.eval.03 | aio.eval.02 |
| 按滚动90天周期刷新评估集 | aio.eval.04 | aio.eval.01 |
| 从生产样本增强评估集（需审核员验证） | aio.eval.05 | aio.eval.04 |

#### aio.drift — 模型漂移监控

> 在生产流量中检测性能漂移。随着输入分布的变化，模型会静默退化；此能力可在其表现为被压力值班接受的差推荐之前捕获问题。

| 层级 | 标准 |
|---|---|
| L1 | 手动定期抽查模型输出。 |
| L2 | 生产输出抽样；每个AI驱动能力的指标漂移检测。 |
| L3 | 漂移告警在>5%退化时触发；自动回退至最后一次已知良好的模型；覆盖率≥0.90。 |
| L4 | 漂移预测时间范围≥7天；自动重新训练触发精度≥0.85；覆盖率≥0.99。 |

**覆盖率分母**: 所有生产环境中的AI驱动门禁。  
**衰减窗口**: 90天。  
**适用范围**: `selected`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_periodic_spot_checks` | `production_output_sampling AND metric_drift_detection_per_capability` | `drift_alerts_on_5pct_degradation AND auto_revert_to_lkg AND coverage >= 0.90` | `drift_prediction_horizon_days >= 7 AND auto_retrain_trigger_precision >= 0.85 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 持续抽样生产模型输出 | aio.drift.01 | aio.eval.02 |
| 按AI驱动能力检测漂移（准确率、FPR、分布偏移） | aio.drift.02 | aio.drift.01 |
| 在>5%退化时触发漂移告警 | aio.drift.03 | aio.drift.02 |
| 在告警时自动回退至最后一次已知良好的模型 | aio.drift.04 | aio.drift.03 |
| 从输入分布趋势预测漂移时间范围 | aio.drift.05 | aio.drift.02 |

---

### 层 15.2: 韧性

#### aio.fallback — 模型错误时的回退策略

> 当AI置信度较低或输出被拒绝时的优雅降级。"模型错误时会发生什么"的能力 —— 与漂移（假设模型原本正确但不再适用）不同。

| 级别 | 标准 |
|---|---|
| L1 | 每个AI驱动能力均需文档化手动覆盖路径。 |
| L2 | 置信度低于阈值时自动回退；覆盖范围 ≥ 0.60 AI驱动门禁。 |
| L3 | 优雅降级路径已测试；回退触发指标被追踪；覆盖范围 ≥ 0.90。 |
| L4 | 回退成功率 ≥ 0.95；用户感知降级率 < 0.02；覆盖范围 ≥ 0.99。 |

**覆盖率分母**: 所有AI驱动门禁。  
**衰减窗口**: 180天。  
**适用范围**: `selected`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_override_paths_documented` | `auto_fallback_on_low_confidence AND coverage >= 0.60` | `degradation_paths_tested AND fallback_trigger_metric_tracked AND coverage >= 0.90` | `fallback_success_rate >= 0.95 AND user_perceived_degradation < 0.02 AND coverage >= 0.99` |

| 技能项 | ID | 依赖项 |
|---|---|---|
| 为每个AI驱动能力文档化手动覆盖路径 | aio.fallback.01 | — |
| 在模型置信度低于阈值时实现自动回退 | aio.fallback.02 | aio.fallback.01 |
| 定期测试优雅降级路径 | aio.fallback.03 | aio.fallback.02 |
| 将回退触发率作为质量信号追踪 | aio.fallback.04 | aio.fallback.02 |
| 在回退期间测量用户感知降级 | aio.fallback.05 | aio.fallback.03 |

---

### 层 15.3: 质量审计

#### aio.quality — AI输出质量审计

> 盲样评审者一致性、追溯性错误率、结果相关性。目录中所有AI接受门禁的C2 AI质量门禁的归属地，与目录中其他位置的AI接受门禁配对。

| 层级 | 标准 |
|---|---|
| L1 | 领域专家定期抽查。 |
| L2 | 每季度进行带标签盲样审计；每个AI接受门禁配对质量指标。 |
| L3 | 审计频率≥每月；评审者一致性指标追踪；追溯性错误率测量；覆盖率≥0.90 AI接受门禁。 |
| L4 | 评审者一致性≥0.80；结果相关性Spearman≥0.70；幻觉率≤0.05；覆盖率≥0.99。 |

**覆盖率分母**: 目录中所有AI接受门禁。  
**衰减窗口**: 90天。  
**适用范围**: `selected`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `periodic_spot_check_by_expert` | `blind_sample_audit_quarterly AND paired_with_acceptance_gates` | `audit_cadence_monthly AND reviewer_agreement_tracked AND retroactive_error_rate_measured AND coverage >= 0.90` | `reviewer_agreement >= 0.80 AND outcome_correlation >= 0.70 AND hallucination_rate <= 0.05 AND coverage >= 0.99` |

| 能力 | ID | 依赖项 |
|---|---|---|
| 建立领域专家评审池 | aio.quality.01 | — |
| 构建带标签盲样审计流水线 | aio.quality.02 | aio.quality.01, kb.rag.04 |
| 为每个AI接受门禁配对质量谓词 | aio.quality.03 | aio.quality.02 |
| 跟踪追溯性错误率（后续标记错误的草稿/已接受的草稿） | aio.quality.04 | aio.quality.03 |
| 测量已接受AI输出与下游成功的相关性 | aio.quality.05 | aio.quality.04 |

## 领域 9: 安全与合规 (`sec`)

### 层 9.1: 身份与访问管理

#### sec.iam — 访问控制

> 身份和访问管理 — 最小权限、时限性权限提升、定期审查、多因素认证（MFA）。确定 *你是谁* 以及 *可以登录哪些系统*；操作授权（`prv.permissions`）在此基础上实现。

| 级别 | 标准 |
|---|---|
| L1 | 个人账户（无共享凭证）；定义基于角色的访问控制（RBAC）；特权账户启用MFA。 |
| L2 | 默认最小权限；季度访问审查；所有访问事件可审计；覆盖率 ≥ 80% 生产账户。 |
| L3 | 生产操作启用即时权限（JIT）；异常访问告警；离职后24小时内撤销访问；特权覆盖 = 100%。 |
| L4 | IAM异常检测精度 ≥ 0.85；访问生命周期零触达率 ≥ 0.80；特权覆盖 = 1.0。 |

**覆盖率分母**: 所有生产账户。  
**衰减窗口**: 90天（与季度访问审查对齐）。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `无共享凭证 AND RBAC定义 AND 特权账户启用MFA` | `默认最小权限 AND 季度访问审查执行 AND 审计日志可搜索 AND 覆盖率 ≥ 0.80` | `JIT访问配置 AND 异常访问告警激活 AND 离职撤销24小时内 AND 特权覆盖 = 1.0` | `IAM异常精度 ≥ 0.85 AND 生命周期零触达率 ≥ 0.80 AND 特权覆盖 = 1.0` |

| 技能项 | ID | 依赖项 |
|---|---|---|
| 为所有用户强制个人账户；消除共享凭证 | sec.iam.01 | — |
| 为所有主要系统定义RBAC，默认最小权限 | sec.iam.02 | sec.iam.01 |
| 为所有特权账户强制MFA | sec.iam.03 | sec.iam.01 |
| 为生产操作实施即时权限（JIT）访问 | sec.iam.04 | sec.iam.02 |
| 每季度审查访问权限；自动撤销未使用访问 | sec.iam.05 | sec.iam.02 |
| 审计并使所有访问授权和撤销事件可搜索 | sec.iam.06 | sec.iam.01 |
| 告警异常访问模式 | sec.iam.07 | sec.iam.06 |
| 离职检查清单中自动化24小时内撤销访问 | sec.iam.08 | sec.iam.05 |

---

### 层 9.2: 漏洞、合规性与密钥管理

#### sec.scan — 安全扫描

> 跨代码、依赖项、容器和运行时的持续安全扫描。漏洞面管理能力，具有30天的衰减窗口：过期的扫描结果比不扫描更差。

| 层级 | 标准 |
|---|---|
| L1 | CI中容器镜像扫描；依赖项扫描存在；覆盖率 > 0% 镜像。 |
| L2 | 关键CVE阻断部署；提交前秘密检测；IaC配置错误扫描；覆盖率 ≥ 80% 生产镜像。 |
| L3 | 强制执行补丁SLA（关键 < 7天 / 高 < 30天 / 中 < 90天）；生产运行时安全监控激活；覆盖率 ≥ 99% 生产镜像。 |
| L4 | 漏洞优先级前1准确率 ≥ 0.80；自动补丁成功率 ≥ 0.85；覆盖率 = 1.0。 |

**覆盖率分母**: 所有生产环境镜像。  
**衰减窗口**: 30天（CVE补丁周期）。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `container_scan_in_ci AND dependency_scan_enabled AND coverage > 0` | `critical_cve_blocks_deployment AND secrets_detection_pre_commit AND iac_misconfig_scan AND coverage >= 0.80` | `patch_sla_enforced AND runtime_security_monitoring_active AND coverage >= 0.99` | `vuln_priority_top1_accuracy >= 0.80 AND auto_patch_success_rate >= 0.85 AND coverage = 1.0` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 在每次构建中通过CI流水线运行容器镜像扫描 | sec.scan.01 | chg.cicd.02 |
| 为所有仓库启用依赖项漏洞扫描 | sec.scan.02 | chg.cicd.02 |
| 对未修复的关键CVE阻断部署 | sec.scan.03 | sec.scan.01, sec.scan.02 |
| 在应用前扫描基础设施即代码的配置错误 | sec.scan.04 | chg.config.04 |
| 提交前运行秘密检测；防止明文秘密进入VCS | sec.scan.05 | — |
| 强制执行补丁SLA：关键 < 7天，高 < 30天，中 < 90天 | sec.scan.06 | sec.scan.03 |
| 在生产环境中激活持续运行时安全监控 | sec.scan.07 | sec.scan.01 |

#### sec.compliance — 合规管理

> 合规态势与审计周期管理。将控制措施映射到证据，自动化证据收集，并闭环处理审计发现。

| 层级 | 标准 |
|---|---|
| L1 | 合规要求文档化；审计发现有责任人和跟踪记录。 |
| L2 | 从基础设施状态自动收集证据；实时合规态势仪表盘；覆盖率 ≥ 60% 审计项。 |
| L3 | 以代码形式定义策略在 CI/CD 和 IaC 中强制合规控制；审计准备 < 1 周（自动化证据包）；覆盖率 = 100% 审计项。 |
| L4 | 合规漂移预测时间范围 ≥ 30 天；自动修复率 ≥ 0.50 的检测到漂移；覆盖率 = 1.0。 |

**覆盖率分母**: 所有审计合规项。  
**衰减窗口**: 365 天（年度审计周期；漂移检查每日）。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `compliance_requirements_doc_exists AND audit_findings_tracked_with_owners` | `automated_evidence_collection AND compliance_dashboard_exists AND coverage >= 0.60` | `policy_as_code_in_cicd AND automated_evidence_packages AND audit_prep_under_1_week AND coverage = 1.0` | `compliance_drift_prediction_horizon_days >= 30 AND auto_remediation_rate >= 0.50 AND coverage = 1.0` |

| 能力项 | ID | 依赖项 |
|---|---|---|
| 按适用标准（SOC2、ISO27001、PCI 等）文档化合规要求 | sec.compliance.01 | — |
| 从基础设施状态自动化收集证据 | sec.compliance.02 | sec.compliance.01 |
| 在实时仪表盘中跟踪合规态势 | sec.compliance.03 | sec.compliance.02 |
| 跟踪审计发现至关闭，包含责任人和截止日期 | sec.compliance.04 | sec.compliance.01 |
| 在共享待办事项中协同管理安全要求与工程要求 | sec.compliance.05 | sec.compliance.01, plt.req.01 |
| 通过以代码形式定义策略在 CI/CD 和 IaC 流水线中强制合规控制 | sec.compliance.06 | sec.compliance.02, chg.config.08 |
| 通过自动化证据包实现 < 1 周的审计准备 | sec.compliance.07 | sec.compliance.02, sec.compliance.06 |

#### sec.secrets — 密钥管理  *(NEW v1.4)*

> 机器凭证生命周期：KMS管理的存储、轮换、审计及与 `chg.config` 的集成。与 `sec.scan.05`（检测密钥*泄露*）和 `sec.iam`（人类身份）不同。密钥管理是*机器身份*方面。

| 层级 | 标准 |
|---|---|
| L1 | 集中式密钥存储存在（vault）；手动配置。 |
| L2 | KMS管理；至少2种密钥类型轮换自动化；覆盖率 ≥ 0.60 生产密钥。 |
| L3 | 轮换频率强制执行（高价值密钥 ≤ 90天，服务账户 ≤ 30天）；审计日志可搜索；CI/CD集成防止配置中明文密钥；覆盖率 ≥ 0.95。 |
| L4 | 自动检测代码/日志中的密钥（零泄露）；轮换成功率 ≥ 0.99；紧急轮换 p95 ≤ 1小时；覆盖率 = 1.0 生产密钥。 |

**覆盖率分母**：所有生产密钥（机器凭证、API密钥、证书）。  
**衰减窗口**：90天（与轮换频率对齐）。  
**适用范围**：`all`。**默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `centralized_secret_storage_exists AND manual_provisioning` | `kms_managed AND rotation_automated_for_two_plus_types AND coverage >= 0.60` | `rotation_cadence_enforced AND audit_log_searchable AND cicd_integration_no_plaintext AND coverage >= 0.95` | `auto_secrets_in_code_detection AND rotation_success_rate >= 0.99 AND emergency_rotation_p95_hours <= 1 AND coverage = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 运营集中式密钥存储（HashiCorp Vault / 云KMS） | sec.secrets.01 | — |
| 强制所有生产密钥使用KMS管理存储 | sec.secrets.02 | sec.secrets.01 |
| 按类型特定频率自动化密钥轮换 | sec.secrets.03 | sec.secrets.02 |
| 将密钥获取集成至 `chg.config`（配置作为代码引用vault路径，而非明文） | sec.secrets.04 | sec.secrets.02, chg.config.01 |
| 自动检测代码/日志/配置中的明文密钥；检测泄露后自动轮换 | sec.secrets.05 | sec.secrets.03, sec.scan.05 |
| 运营紧急轮换工作流，p95 ≤ 1小时 | sec.secrets.06 | sec.secrets.03 |

## 领域 16: 团队能力与运营模型 (`tm`)  *(NEW v1.4)*

> **为何存在此领域。** 目录对基础设施、服务、可靠性、安全性进行了评级，但未涵盖团队本身。v1.4 新增 `tm` 作为横向基础：SRE 团队成员如何协作（团队构成、节奏、项目管理、协作）以及个体（培训、身心健康）。不同类型的**能力**——输出为实践与仪式，而非平台功能。每个平台的 SRE 子团队对其自身的 `tm.*` 进行评级（适用范围默认为 `all`）。

### 层 16.1: 团队构成与覆盖率
 /think

#### tm.staffing — 值班与覆盖公平性

> 人员编制与范围的对比，跨时区、资历和育儿假的值班轮换公平性。覆盖缺口和轮换不公平性是人员流失和过度工作的主要指标。

| 层级 | 标准 |
|---|---|
| L1 | 每个平台的SRE人员名单；值班轮换已定义。 |
| L2 | 人员编制与范围的对比被跟踪；轮换公平性被衡量（每位工程师每季度的小时数，按时区/资历分配）。 |
| L3 | 覆盖公平性 ≤ 1.5倍轮换成员间的方差；育儿假/病假分配政策被强制执行；季度审查。 |
| L4 | 覆盖公平性 ≤ 1.2倍滚动12个月的方差；离职率 ≤ 0.10年；人员缺口自动标记与范围基准对比。 |

**覆盖率分母**: 团队运营的所有值班轮换。
**衰减窗口**: 90天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `roster_exists AND rotation_defined` | `headcount_vs_scope_tracked AND rotation_fairness_measured` | `coverage_equity_variance <= 1.5 AND leave_distribution_policy_enforced AND quarterly_review_executed` | `coverage_equity_variance <= 1.2 AND annual_attrition <= 0.10 AND staffing_gap_auto_flag` |

| 技能 | ID | 需要 |
|---|---|---|
| 维护每个平台的SRE人员名单，包含角色和资历 | tm.staffing.01 | — |
| 定义并运营每个平台的值班轮换 | tm.staffing.02 | tm.staffing.01 |
| 每季度跟踪人员编制与范围；标记缺口 | tm.staffing.03 | tm.staffing.01 |
| 测量轮换公平性（每位工程师每季度的小时数，按时区分配） | tm.staffing.04 | tm.staffing.02 |
| 强制执行育儿假/病假分配政策 | tm.staffing.05 | tm.staffing.04 |
| 自动标记人员缺口与范围基准对比 | tm.staffing.06 | tm.staffing.03 |

#### tm.competency — 基于角色的能力图谱

> 每个 SRE 角色所需的必要能力及个人能力差距评估。缺乏此内容，招聘、晋升和培训将无从下手。

| 层级 | 标准 |
|---|---|
| L1 | 存在角色定义（SRE I/II/III，高级 SRE，Staff SRE）。 |
| L2 | 每个角色的必要能力文档化；个人能力差距评估；半年度评审。 |
| L3 | 个人能力差距驱动的培训计划；经理季度检查；高级角色继任计划。 |
| L4 | 团队能力覆盖 ≥ 所需矩阵的 0.90；高级角色继任深度 ≥ 2。 |

**覆盖率分母**：所有 SRE 团队成员 × 所需能力。  
**衰减窗口**：180 天。  
**适用范围**：`all`。**默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `role_definitions_exist` | `required_competencies_documented AND per_individual_gap_assessment AND semi_annual_review` | `gap_driven_training_plan AND quarterly_manager_checkins AND succession_planning_senior_roles` | `competency_coverage >= 0.90 AND succession_depth_senior_roles >= 2` |

| 能力 | ID | 需要 |
|---|---|---|
| 定义 SRE 角色梯度并明确各层级职责 | tm.competency.01 | — |
| 文档化每个角色的必要能力 | tm.competency.02 | tm.competency.01 |
| 每半年执行个人能力差距评估 | tm.competency.03 | tm.competency.02 |
| 为个人构建能力差距驱动的培训计划 | tm.competency.04 | tm.competency.03 |
| 识别高级角色的继任候选人 | tm.competency.05 | tm.competency.04 |

---

### 层 16.2: 运营模型
 /think

#### tm.cadence — 会议、仪式与节奏

> 重复性会议（站会、回顾、复盘、计划同步）、会议负荷管理、同步与异步平衡。会议过载是无声的生产力杀手；本能力评估纪律性。

| 层级 | 标准 |
|---|---|
| L1 | 存在重复性会议（站会、回顾、计划）。 |
| L2 | 每类会议有议程模板；明确每类会议目的；每类会议有异步替代方案文档。 |
| L3 | 按工程师测量会议负荷；同步-异步平衡跟踪；回顾行动项闭环率 ≥ 0.70。 |
| L4 | 工程师每周会议负荷 p95 ≤ 8h；回顾行动项闭环率 ≥ 0.80；会议净推荐值（NPS）≥ 4/5 持续。 |

**覆盖率分母**: 团队运营的所有重复性会议。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `recurring_meetings_exist` | `agenda_templates AND explicit_purpose AND async_alternative_documented` | `meeting_load_measured AND sync_async_balance_tracked AND retro_action_close_rate >= 0.70` | `meeting_load_p95_hours_per_week <= 8 AND retro_action_close_rate >= 0.80 AND meeting_nps >= 4` |

| 技能 | ID | 需要 |
|---|---|---|
| 按约定节奏执行站会、回顾、计划同步 | tm.cadence.01 | — |
| 为每类重复性会议文档议程模板 + 明确目的 | tm.cadence.02 | tm.cadence.01 |
| 为每类同步会议文档异步替代方案 | tm.cadence.03 | tm.cadence.02 |
| 按工程师每周测量会议负荷 | tm.cadence.04 | tm.cadence.01 |
| 跟踪回顾行动项闭环率 | tm.cadence.05 | tm.cadence.01 |

#### tm.project-mgmt — 项目与计划管理

> 路线图规划、工作跟踪、交付实践、OKR对齐。团队如何在值班队列之外进行规划和交付。

| 层级 | 标准 |
|---|---|
| L1 | 计划被跟踪（Jira / Notion / 等）。 |
| L2 | 每季度发布路线图；每个计划的负责人 + 里程碑日期。 |
| L3 | 每个计划与团队OKR对齐；每周状态更新；每个计划维护风险登记册。 |
| L4 | 按时交付率 ≥ 0.75；OKR达成率 ≥ 0.70；跨团队交接P95 ≤ 5个工作日。 |

**覆盖率分母**: 当前规划周期内的所有SRE计划。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `initiatives_tracked` | `quarterly_roadmap_published AND owner_per_initiative AND milestone_dates` | `okr_alignment_per_initiative AND weekly_status_updates AND risk_register_maintained` | `on_time_delivery_rate >= 0.75 AND okr_achievement >= 0.70 AND cross_team_handoff_p95_days <= 5` |

| 技能 | ID | 需要 |
|---|---|---|
| 在集中跟踪器中跟踪所有SRE计划 | tm.project-mgmt.01 | plt.req.02 |
| 每季度发布团队路线图，包含负责人 + 里程碑日期 | tm.project-mgmt.02 | tm.project-mgmt.01 |
| 将每个计划与团队OKR对齐 | tm.project-mgmt.03 | tm.project-mgmt.02, plt.req.08 |
| 维护每个计划的风险登记册；每周同步中展示 | tm.project-mgmt.04 | tm.project-mgmt.02 |
| 每季度测量按时交付率 | tm.project-mgmt.05 | tm.project-mgmt.02 |

#### tm.collab — 协作实践

> 代码审查文化、结对编程、决策规范（RFCs、ADR）以及跨团队知识共享。团队如何做出决策并互相学习。

| 等级 | 标准 |
|---|---|
| L1 | 合并时需进行代码审查；鼓励编写设计文档。 |
| L2 | 代码审查SLA（24–48小时）；采用ADR / RFC模板；可选安排结对编程时段。 |
| L3 | 跟踪代码审查参与情况；ADR确认重大技术决策；跨团队知识共享频率（每月brown-bag或类似活动）。 |
| L4 | 代码审查p95 ≤ 2.4小时；ADR覆盖 ≥ 0.90的重大技术决策；跨团队贡献率 ≥ 0.30（工程师贡献至邻近团队仓库）。 |

**覆盖率分母**: 所有重大技术决策 × 所有团队贡献者。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `code_review_required AND design_docs_encouraged` | `code_review_sla AND adr_rfc_template_adopted AND pairing_slots_available` | `code_review_participation_tracked AND adrs_ratify_decisions AND cross_team_knowledge_share_cadence` | `code_review_p95_hours <= 24 AND adr_coverage >= 0.90 AND cross_team_contribution_rate >= 0.30` |

| 技能 | ID | 依赖 |
|---|---|---|
| 对所有合并强制执行代码审查；按工程师跟踪参与情况 | tm.collab.01 | — |
| 采用ADR / RFC模板用于重大技术决策 | tm.collab.02 | tm.collab.01 |
| 可选安排每位工程师日历中的结对编程时段 | tm.collab.03 | — |
| 每月运行跨团队知识共享会话 | tm.collab.04 | tm.collab.02 |
| 将代码审查p95延迟作为团队质量指标跟踪 | tm.collab.05 | tm.collab.01 |

---

### 层 16.3: 个人效能
 /think

#### tm.training — 入职与职业发展

> 新员工入职流程、持续技术培训、认证、职业发展路径。将新员工转化为高级贡献者的流程。

| 层级 | 标准 |
|---|---|
| L1 | 新员工入职检查清单；基础培训材料。 |
| L2 | 入职 ramp 时间跟踪（目标：< 90 天首次值班）；持续技术培训日历。 |
| L3 | 每个角色的职业发展路径定义；每位工程师的认证预算；导师计划。 |
| L4 | 时间到生产力 P95 ≤ 90 天；每个角色每个季度晋升准备深度 ≥ 1；每位工程师的培训投入 ≥ 基线。 |

**覆盖率分母**: 所有 SRE 团队成员 × 必要培训计划。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `new_hire_onboarding_checklist AND basic_training_materials` | `ramp_time_tracked AND ongoing_training_calendar` | `career_path_definitions AND certification_budget AND mentorship_program` | `time_to_productivity_p95_days <= 90 AND promotion_readiness_depth >= 1 AND training_spend_at_baseline` |

| 技能 | ID | 需要 |
|---|---|---|
| 使用入职 ramp 关键里程碑操作新员工入职检查清单 | tm.training.01 | — |
| 跟踪每位新员工的入职 ramp 时间 | tm.training.02 | tm.training.01 |
| 发布持续技术培训日历 | tm.training.03 | — |
| 每个角色定义职业发展路径并设定可衡量标准 | tm.training.04 | tm.competency.01 |
| 通过命名的导师-学员配对操作导师计划 | tm.training.05 | tm.training.04 |

#### tm.wellbeing — 个人生产力与身心健康

> 聚焦时间、深度工作规范、同步/异步平衡、过劳信号、个人工作负载监控。以 `obs.*` 监控系统的方式监控人类的能力建设。

| 层级 | 标准 |
|---|---|
| L1 | 年假政策执行；在一对一会议中讨论过劳问题。 |
| L2 | 按个人跟踪过劳信号（工作时长、值班负荷、响应频率）；工作负载监控仪表盘。 |
| L3 | 强制聚焦时间块（≥ 2小时/天不间断平均）；值班负荷平衡政策；每季度执行身心健康脉冲调查。 |
| L4 | 滚动90天内过劳评分 < 0.20；年假使用率 ≥ 0.80；经理标记事件前子临床过劳指标召回率 ≥ 0.85。 |

**覆盖率分母**: 所有SRE团队成员。  
**衰减窗口**: 90天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `pto_policy_enforced AND burnout_discussed_in_1on1` | `burnout_signals_tracked AND workload_monitoring_dashboard` | `focus_time_blocks_enforced AND oncall_load_balance_policy AND wellbeing_pulse_survey_quarterly` | `burnout_score < 0.20 AND pto_utilization >= 0.80 AND subclinical_burnout_recall >= 0.85` |

| 技能 | ID | 需要 |
|---|---|---|
| 执行年假政策；跟踪使用情况 | tm.wellbeing.01 | — |
| 按个人跟踪过劳信号（时长、值班负荷、响应频率） | tm.wellbeing.02 | tm.staffing.04 |
| 运行对经理可见的工作负载监控仪表盘 | tm.wellbeing.03 | tm.wellbeing.02 |
| 强制聚焦时间块（≥ 2小时/天不间断） | tm.wellbeing.04 | tm.cadence.04 |
| 每季度执行身心健康脉冲调查 | tm.wellbeing.05 | — |
| 在经理标记事件前检测子临床过劳指标 | tm.wellbeing.06 | tm.wellbeing.03 |

# TIER 2 — 遥测

检测基础。它支撑 `inc`/`chg`，同时自身也需要作为独立运维能力来建设。

---

## 领域 1: 可观测性与监控 (`obs`)

### 层 1.1: 指标收集

#### obs.golden — 黄金信号监控

> 跨服务（RED）和基础设施（USE）的基础指标监控，以及业务 KPI 指标。其余可观测性能力依赖的基础层。

| 层级 | 标准 |
|---|---|
| L1 | 手动设置，包含上手文档；至少1个服务具备RED/USE监控；覆盖率 > 0%。 |
| L2 | 标准化数据采集工具；RED/USE规范存在；覆盖率 ≥ 60%生产服务；覆盖率指标被追踪。 |
| L3 | CI门禁（监控不足会阻断发布）；OpenTelemetry作为组织标准；覆盖率 ≥ 90%；新服务自动注册。 |
| L4 | 单位经济指标被监控；指标配置漂移检测与自动修复机制激活；覆盖率 ≥ 0.99；每请求成本面板已发布。 |

**覆盖率分母**: 所有生产服务（来源为 `reg.svc-catalog`）。
**衰减窗口**: 90天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `doc_url_exists AND instrumented_services >= 1` | `coverage_metric_exists AND coverage >= 0.60` | `ci_gate_enabled AND coverage >= 0.90 AND otel_sdk_standard` | `unit_economics_dashboards_active AND metric_config_drift_alerts_active AND drift_remediation_p95_hours <= 24 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 部署集中式指标平台，收集所有服务数据 | obs.golden.01 | — |
| 按服务部署RED指标（速率、错误、持续时间） | obs.golden.02 | obs.golden.01 |
| 按基础设施节点部署USE指标（利用率、饱和度、错误） | obs.golden.03 | obs.golden.01 |
| 与基础设施指标同步部署业务 KPI 指标 | obs.golden.04 | obs.golden.02 |
| 采用OpenTelemetry SDK作为组织级监控标准 | obs.golden.05 | obs.golden.01 |
| 添加指标覆盖率CI门禁：缺失必要指标则构建失败 | obs.golden.06 | obs.golden.05 |
| 跟踪每请求成本/单位经济指标 | obs.golden.07 | obs.golden.04 |

#### obs.infra — 基础设施层覆盖

> 所有基础设施层（主机、容器、网关、中间件、数据、云）的端到端指标覆盖 —— 任何异常均可在异常发生层被可视化。

| 层级 | 标准 |
|---|---|
| L1 | 手动配置；主机层（CPU/内存/磁盘/网络）指标可采集；基础仪表盘存在。 |
| L2 | 全层覆盖：容器 / 网关 / 中间件 / 数据；按RZ钻取仪表盘；覆盖率 ≥ 60%。 |
| L3 | 新集群自动注册；全层覆盖 ≥ 90%；云指标接入；CDN/DNS指标接入。 |
| L4 | 异常基线运营精度 ≥ 0.85（在标记漂移数据集上）；全层覆盖 ≥ 0.99；按集群/节点自动钻取；基线重训练周期 ≤ 30天。 |

**覆盖率分母**: 所有生产服务的基础设施层。
**衰减窗口**: 90天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `host_metrics_collected AND basic_dashboard_exists` | `multi_layer_coverage_exists AND rz_drilldown_exists AND coverage >= 0.60` | `new_cluster_auto_enroll_enabled AND coverage >= 0.90 AND dns_cdn_metrics_ingested` | `anomaly_baseline_precision >= 0.85 AND baseline_retrain_interval_days <= 30 AND coverage >= 0.99` |

| 技能项 | ID | 依赖项 |
|---|---|---|
| 采集主机层指标：每台虚拟机和物理机的CPU、内存、磁盘、网络指标 | obs.infra.01 | obs.golden.01 |
| 采集容器层指标：CPU限流、内存限制、OOM事件 | obs.infra.02 | obs.infra.01 |
| 采集网关层指标：ALB/NLB/SPEX请求率、延迟、错误率 | obs.infra.03 | obs.infra.01 |
| 采集中间件层指标：Kafka TPS/磁盘、缓存代理CPU、Redis CPU/内存 | obs.infra.04 | obs.infra.01 |
| 采集数据层指标：数据库存储/连接、ES存储/索引、MMDB | obs.infra.05 | obs.infra.01 |
| 采集DNS和CDN指标 | obs.infra.06 | obs.infra.03 |
| 接入云服务商指标（GCP等） | obs.infra.07 | obs.golden.01 |
| 构建按RZ和按集群钻取仪表盘 | obs.infra.08 | obs.infra.01, obs.infra.02, obs.infra.03, obs.infra.04, obs.infra.05 |
| 新集群首次部署时自动注册到指标采集 | obs.infra.09 | obs.infra.08 |

#### obs.pipeline — 遥测管道可靠性  *(NEW v1.4 from G)*

> 元可观测性：遥测收集器、聚合器和数据摄入管道自身的 SLO。当指标收集器宕机时，可观测性其余部分会静默失效。此能力使这一问题变得可见。

| 层级 | 标准 |
|---|---|
| L1 | 遥测管道组件已登记（收集器、聚合器、数据摄入端点）；手动健康检查。 |
| L2 | 对每个管道组件执行合成探针；发布数据摄入延迟和丢弃率指标；覆盖率 ≥ 0.60 的管道。 |
| L3 | 定义并跟踪管道 SLO（数据摄入延迟 p95、丢弃率、查询可用性）；管道告警优先级为 SEV1；覆盖率 ≥ 0.90。 |
| L4 | 管道可用性 ≥ 0.999；数据丢失率 < 0.001；自动故障切换至冗余数据摄入路径；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有遥测管道组件（指标、日志、追踪数据摄入和存储）。
**衰减窗口**: 90 天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `pipeline_components_inventoried AND manual_health_checks` | `synthetic_probes_per_component AND ingest_lag_and_drop_metrics AND coverage >= 0.60` | `pipeline_slo_defined_and_tracked AND sev1_alerts_on_pipeline AND coverage >= 0.90` | `pipeline_availability >= 0.999 AND data_loss_rate < 0.001 AND auto_failover_to_redundant_paths AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 登记所有遥测管道组件（收集器、聚合器、数据摄入、存储） | obs.pipeline.01 | — |
| 对每个管道组件执行合成探针 | obs.pipeline.02 | obs.pipeline.01 |
| 发布管道自身的数据摄入延迟和丢弃率指标 | obs.pipeline.03 | obs.pipeline.02 |
| 定义并跟踪管道 SLO（可用性、延迟、丢弃） | obs.pipeline.04 | obs.pipeline.03 |
| 当管道 SLO 超限时触发 SEV1 级告警 | obs.pipeline.05 | obs.pipeline.04 |
| 运行具备自动故障切换的冗余数据摄入路径 | obs.pipeline.06 | obs.pipeline.04 |

---

### 层 1.2: 日志
 /think

#### obs.log-mgmt — 集中式日志管理

> 将所有服务的日志聚合、保留和可搜索性集中到一个后端。没有集中式日志，根本原因分析流程无法端到端运行。

| 级别 | 标准 |
|---|---|
| L1 | 集中式日志后端存在；支持基础查询；保留策略已文档化；覆盖率 > 0%。 |
| L2 | 多维度搜索（服务/集群/可用区/时间）；崩溃/恐慌告警已激活；保留策略已执行；覆盖率 ≥ 60%。 |
| L3 | 堆栈跟踪去重；异常检测模式已激活；覆盖率 ≥ 90%。 |
| L4 | 日志异常检测在标记数据集上精确度 ≥ 0.80 且召回率 ≥ 0.70；覆盖率 ≥ 0.99；p95 搜索延迟 < 500 ms。 |

**覆盖率分母**: 所有生产服务 (`reg.svc-catalog`)。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `log_backend_exists AND basic_search_functional AND retention_doc_exists` | `multi_dim_search_enabled AND crash_alert_active AND coverage >= 0.60` | `dedup_enabled AND anomaly_detection_enabled AND coverage >= 0.90` | `log_anomaly_precision >= 0.80 AND log_anomaly_recall >= 0.70 AND p95_search_latency_ms < 500 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 将所有服务日志聚合到一个可搜索的后端 | obs.log-mgmt.01 | — |
| 启用多维度日志搜索：服务、集群、可用区、时间范围 | obs.log-mgmt.02 | obs.log-mgmt.01 |
| 根据数据分类定义并强制执行日志保留策略 | obs.log-mgmt.03 | obs.log-mgmt.01 |
| 在所有服务中激活崩溃/恐慌关键词告警 | obs.log-mgmt.04 | obs.log-mgmt.02 |
| 实现堆栈跟踪去重以抑制重复错误噪声 | obs.log-mgmt.05 | obs.log-mgmt.04 |
| 启用基于日志的已知错误模式异常检测 | obs.log-mgmt.06 | obs.log-mgmt.05 |

#### obs.log-qual — 日志质量标准

> 结构化、模式强制的日志记录，使日志可被机器解析，并能与指标和追踪关联 —— 而不仅仅是人类可读的文本。

| 级别 | 标准 |
|---|---|
| L1 | 结构化日志标准文档化；至少有1个服务使用JSON日志记录。 |
| L2 | 定义标准模式（时间戳/级别/服务/集群/TraceID）；严重性标准化；覆盖率 ≥ 60%；TraceID注入已部署。 |
| L3 | CI门禁（缺少模式字段会阻断部署）；采样可配置且不丢失ERROR行；覆盖率 ≥ 90%。 |
| L4 | 激活模式漂移检测；自动修正PR率 ≥ 0.50，且盲样评审一致性 ≥ 0.80（aio.quality）；覆盖率 ≥ 0.99；ERROR行丢弃率 < 0.001。 |

**覆盖率分母**：所有生产服务。  
**衰减窗口**：90天（较v1.3的180天收紧——日志质量漂移速度更快）。  
**适用范围**：`all`。**默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `log_schema_doc_exists AND at_least_one_service_json_logging` | `canonical_schema_published AND trace_id_injection_exists AND coverage >= 0.60` | `ci_log_quality_gate_enabled AND coverage >= 0.90` | `schema_drift_detection_active AND auto_correction_pr_rate >= 0.50 AND blind_sample_reviewer_agreement >= 0.80 AND error_line_drop_rate < 0.001 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 在组织范围内强制实施结构化JSON日志记录 | obs.log-qual.01 | obs.log-mgmt.01 |
| 定义标准日志模式：时间戳、级别、服务、集群、AZ、TraceID、SpanID | obs.log-qual.02 | obs.log-qual.01 |
| 标准化严重性级别：DEBUG / INFO / WARN / ERROR / FATAL | obs.log-qual.03 | obs.log-qual.01 |
| 通过TraceID和SpanID丰富日志以实现跨信号关联 | obs.log-qual.04 | obs.log-qual.02 |
| 实现可配置的日志采样且不丢失ERROR行 | obs.log-qual.05 | obs.log-qual.03 |
| 添加日志质量CI门禁：缺少必填模式字段会阻断部署 | obs.log-qual.06 | obs.log-qual.02 |

---

### 层 1.3：分布式追踪

#### obs.trace — 追踪传播

> 跨服务、HTTP 和异步消息的端到端请求追踪传播。`obs.topo` 和基于追踪的根因分析（RCA）的先决条件。

| 层级 | 标准 |
|---|---|
| L1 | 分布式追踪后端运行正常；至少有 1 个服务已进行仪器化。 |
| L2 | 追踪上下文通过 HTTP + 消息队列传播；每个调用生成一个跨度；覆盖率 ≥ 60% 服务。 |
| L3 | 从告警和故障页面可链接追踪；SLO 违规事件与追踪关联；覆盖率 ≥ 90% 跨服务调用。 |
| L4 | 跨服务追踪覆盖率 ≥ 0.99；通过追踪的 RCA 首次尝试成功率 ≥ 0.70（来自 inc.rca 监控数据）。 |

**覆盖率分母**：所有跨服务调用路径。  
**衰减窗口**：90 天。  
**适用范围**：`all`。**默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `tracing_backend_operational AND at_least_one_service_instrumented` | `http_mq_propagation_enabled AND span_per_call AND coverage >= 0.60` | `alert_trace_link_exists AND slo_trace_link_exists AND coverage >= 0.90` | `cross_service_coverage >= 0.99 AND rca_trace_first_attempt_success_rate >= 0.70` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 操作分布式追踪后端（Jaeger / Zipkin / OTLP 兼容） | obs.trace.01 | obs.golden.01 |
| 通过 HTTP 和 MQ 头部在所有服务间传播追踪上下文 | obs.trace.02 | obs.trace.01 |
| 为每个入站和出站调用创建包含时间戳和状态的跨度 | obs.trace.03 | obs.trace.02 |
| 使追踪可从告警和故障页面直接链接 | obs.trace.04 | obs.trace.03 |
| 将 SLO 违规事件与违规窗口内的代表性追踪关联 | obs.trace.05 | obs.trace.04 |

#### obs.topo — 服务拓扑与依赖关系图

> 从追踪数据中推导出的实时服务依赖关系图，并与声明的部署记录（`reg.deployment-map`）进行核对。RCA 工作流导航的运行时拓扑图。

| 等级 | 标准 |
|---|---|
| L1 | 存在手动维护的服务拓扑文档。 |
| L2 | 依赖关系图自动从追踪数据中推导；每项服务均可浏览上游/下游依赖关系。 |
| L3 | 拓扑图与告警集成；异常边被高亮显示；用于 RCA 工作流；追踪推导的拓扑图与 `reg.deployment-map` 进行核对，漂移标记被激活。 |
| L4 | 拓扑变更影响预测精度 ≥ 0.75；服务依赖关系新鲜度最大年龄 ≤ 24 小时；检测到孤儿服务后 1 小时内自动标记；运行时与声明拓扑图漂移检测召回率 ≥ 0.95（针对 `reg.deployment-map`）。 |

**覆盖率分母**: 所有生产服务依赖。
**衰减窗口**: 90 天。
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `service_topo_doc_exists` | `auto_topo_generation_from_traces AND upstream_downstream_browse_enabled` | `alert_to_topo_integration_exists AND anomaly_highlight_enabled AND rca_workflow_uses_topo AND deployment_map_reconciliation_active` | `change_impact_prediction_precision >= 0.75 AND dependency_freshness_max_age_hours <= 24 AND orphan_detection_p99_hours <= 1 AND deployment_map_drift_recall >= 0.95` |

| 技能 | ID | 需要 |
|---|---|---|
| 从追踪数据中推导实时服务依赖关系图 | obs.topo.01 | obs.trace.02 |
| 可视化突出关键路径并标记异常或缓慢边 | obs.topo.02 | obs.topo.01 |
| 启用每项服务的上游和下游依赖关系浏览 | obs.topo.03 | obs.topo.01 |
| 将拓扑图集成到故障工具中：告警点击打开受影响节点 | obs.topo.04 | obs.topo.01 |
| 将依赖关系图作为 RCA 工作流输入：拓扑图 → 深入分析 → 追踪 → 日志 | obs.topo.05 | obs.topo.04, obs.trace.05 |
| 将追踪推导的拓扑图与声明的部署记录核对；标记漂移 | obs.topo.06 | obs.topo.01, reg.deployment-map.04 |

#### obs.mesh — 服务网格可观测性  *(NEW v1.4 from G)*

> 东西向可见性：mTLS 握手、网格层重试、网格 RBAC 强制执行、sidecar 健康状态。网格是其余堆栈运行的基底；若缺乏网格感知的可观测性，网关和服务层级信号将遗漏网格内部的故障模式。

| 层级 | 标准 |
|---|---|
| L1 | 网格部署已登记（sidecar、控制平面）；可收集基础网格指标。 |
| L2 | 网格指标已采集（mTLS 握手、重试、延迟、每网格路由错误率）；覆盖率 ≥ 0.60 的网格启用服务。 |
| L3 | 网格层告警集成 `obs.alert-def`；网格 RBAC 拒绝事件已展示；sidecar 重启异常检测；覆盖率 ≥ 0.90。 |
| L4 | 网格层配置漂移检测（sidecar 配置 vs 声明）召回率 ≥ 0.90；覆盖率 ≥ 0.99 的网格启用服务。 |

**覆盖率分母**：所有启用网格的服务（`reg.svc-catalog` 子集，包含网格 sidecar）。  
**衰减窗口**：90 天。  
**适用范围**：`selected`（仅服务网格平台）。  
**默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `网格部署已登记 AND 可收集基础网格指标` | `网格指标已采集 AND 覆盖率 ≥ 0.60` | `网格层告警集成 AND 网格 RBAC 拒绝事件已展示 AND sidecar 重启异常检测 AND 覆盖率 ≥ 0.90` | `网格层配置漂移检测召回率 ≥ 0.90 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 所需技能 |
|---|---|---|
| 登记网格部署（sidecar、控制平面组件） | obs.mesh.01 | — |
| 收集每网格路由的 mTLS 握手 / 重试 / 延迟 / 错误指标 | obs.mesh.02 | obs.mesh.01, obs.golden.01 |
| 将网格层告警集成 `obs.alert-def` | obs.mesh.03 | obs.mesh.02, obs.alert-def.01 |
| 在故障时间线中展示网格 RBAC 拒绝事件 | obs.mesh.04 | obs.mesh.02 |
| 检测网格配置漂移（sidecar 配置 vs 声明） | obs.mesh.05 | obs.mesh.02 |

---

### 层级 1.4：告警
 /think

#### obs.alert-def — 告警定义与质量

> 告警定义规范：SLO-burn-rate 报警，严重级别分配，告警路由至团队，噪声预算执行。不良告警的危害大于漏报告警。

| 级别 | 标准 |
|---|---|
| L1 | 告警严重级别定义；每个告警都有操作手册链接。 |
| L2 | SLO-burn-rate 报警替代静态阈值（核心服务）；异常检测激活；告警路由至团队配置；覆盖率 ≥ 60% T0/T1 服务。 |
| L3 | 每季度执行告警噪声审查；噪声预算 ≤ 3 可操作页面/班次；已知模式自动修复；覆盖率 ≥ 90% T0/T1 服务。 |
| L4 | 可操作页面/班次 p95 ≤ 3 持续 90 天以上；自动修复成功率 ≥ 0.80；自动抑制误报率 ≤ 0.02；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有 T0/T1 服务的严重级别检查清单 (`reg.svc-tier` × `reg.alert-tax`)。  
**衰减窗口**：90 天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `严重级别定义 AND 每个告警都有操作手册链接` | `SLO-burn-rate 报警激活 AND 团队路由配置 AND 覆盖率 ≥ 0.60` | `季度噪声审查执行 AND 噪声预算达标 AND 自动修复存在 AND 覆盖率 ≥ 0.90` | `可操作页面/班次 p95 ≤ 3 AND 自动修复成功率 ≥ 0.80 AND 抑制误报率 ≤ 0.02 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义告警严重级别：Info / Warn / Error / Critical | obs.alert-def.01 | reg.event-tax.01 |
| 将每个告警链接到操作手册或标准操作程序 | obs.alert-def.02 | obs.alert-def.01 |
| 采用 SLO-burn-rate 报警替代用户面对服务的静态阈值 | obs.alert-def.03 | obs.alert-def.01 |
| 启用关键指标的异常检测（动态基线或 ML 基础） | obs.alert-def.04 | obs.alert-def.01 |
| 配置告警路由至团队：每个告警都有定义的所有权团队 | obs.alert-def.05 | obs.alert-def.01, reg.svc-owner.01 |
| 每季度执行告警噪声审查；修剪低价值告警 | obs.alert-def.06 | obs.alert-def.05 |
| 从告警触发已知且可自动修复的故障模式的自动修复 | obs.alert-def.07 | obs.alert-def.02, obs.alert-def.05 |

#### obs.alert-sop — 告警到SOP的关联

> 每个告警均关联至可执行的SOP。实现从操作手册 → 一键操作 → 自动修复的渐进式自动化路径。v1.4版本新增AI级配对，用于SOP推荐L4指标。

| 层级 | 标准 |
|---|---|
| L1 | 手动维护的告警ID ↔ SOP ID映射；告警通知中包含SOP链接。 |
| L2 | 系统化映射；告警触发时自动展示SOP链接；执行结果记录；覆盖率 ≥ 70% 的告警类型。 |
| L3 | 告警触发时自动展示SOP（展示率 ≥ 95%）；SOP有效性分析（MTTR对比）；覆盖率 ≥ 90%。 |
| L4 | 自动触发率 ≥ 0.50 的可自动化告警；自动触发安全回滚率 ≥ 0.95；覆盖率 ≥ 0.99；SOP推荐前1名接受率 ≥ 0.70，且与 `aio.quality` 盲样一致性 ≥ 0.80。 |

**覆盖率分母**: 所有定义的告警类型 (`reg.alert-tax`)。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `mapping_table_exists AND sop_url_in_alert_notification` | `system_mapping_exists AND execution_result_recorded AND coverage >= 0.70` | `auto_surface_rate >= 0.95 AND mttr_analysis_exists AND coverage >= 0.90` | `auto_trigger_rate >= 0.50 AND auto_trigger_safe_rollback_rate >= 0.95 AND sop_top1_accept_rate >= 0.70 AND ai_quality_blind_sample_agreement >= 0.80 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 在平台中维护告警ID ↔ SOP ID的映射表 | obs.alert-sop.01 | obs.alert-def.02 |
| 告警触发时自动在告警通知中展示相关SOP | obs.alert-sop.02 | obs.alert-sop.01, kb.graph.03 |
| 按告警事件记录SOP执行结果 | obs.alert-sop.03 | obs.alert-sop.02 |
| 对已分类的故障模式实现无需人工干预的SOP自动触发 | obs.alert-sop.04 | obs.alert-sop.03 |
| 跟踪SOP有效性：SOP自动化前后的MTTR对比 | obs.alert-sop.05 | obs.alert-sop.04 |

---

### 层 1.5: 仪表盘

#### obs.dash — 仪表盘标准与覆盖范围

> 标准化仪表盘覆盖所有生产服务，按故障发生时的使用场景组织：钻取层级（全局 → 可用区 → 区域 → 集群 → 节点），告警-操作手册关联，高管层SLO视图。

| 层级 | 标准 |
|---|---|
| L1 | 存在标准仪表盘模板；关键服务有仪表盘。 |
| L2 | 支持全局→可用区→区域→集群→节点的钻取层级；仪表盘从告警操作手册关联；覆盖范围 ≥ 60%。 |
| L3 | 新服务部署自动生成仪表盘；集群验收自动检查仪表盘；覆盖范围 ≥ 90%。 |
| L4 | 新服务仪表盘配置P95 ≤ 60分钟；高管层SLO仪表盘发布；覆盖范围 ≥ 0.99。 |

**覆盖范围分母**：所有生产服务 (`reg.svc-catalog`)。  
**衰减窗口**：180天。  
**适用范围**：`all`。 **默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `template_exists AND critical_services_have_dashboards` | `drilldown_hierarchy_functional AND alert_runbook_linked AND coverage >= 0.60` | `auto_dashboard_generation_enabled AND acceptance_check_automated AND coverage >= 0.90` | `dashboard_provision_p95_minutes <= 60 AND executive_slo_dashboard_exists AND coverage >= 0.99` |

| 技能项 | ID | 依赖项 |
|---|---|---|
| 为每种服务类型创建标准仪表盘模板 | obs.dash.01 | obs.golden.02, obs.golden.03 |
| 实现钻取层级：全局 → 可用区 → 区域 → 集群 → 节点 | obs.dash.02 | obs.infra.08 |
| 从告警操作手册和故障页面关联仪表盘 | obs.dash.03 | obs.dash.01, obs.alert-def.02 |
| 按用户旅程和业务成果组织仪表盘 | obs.dash.04 | obs.dash.01 |
| 为业务利益相关者提供高管层SLO仪表盘 | obs.dash.05 | obs.dash.04 |
| 部署时自动为新服务生成仪表盘 | obs.dash.06 | obs.dash.01 |
| 将仪表盘覆盖范围纳入集群验收检查清单 | obs.dash.07 | obs.dash.06 |

# TIER 3 — 运维工作流

日常SRE工作。基于遥测数据和基础架构。

---

## 领域 4: 服务上架 (`svc`)

> `svc` 覆盖将新服务引入生产环境的*行政*生命周期：接入、分类、需求定义、初始堆栈注册和验收。*技术*执行部分（IaC、多层资源供应、运维门户、运维授权）位于领域 12 (`prv`)。

### 层 4.1: 服务上架 工作流
 /think

#### svc.intake — 服务接入与分类

> 管理上架流程：接收新服务请求，分类其层级和配置文件，通过审批流程，并在 `reg` 中注册身份/层级/所有权记录。通过 `svc.requirements` 委托技术执行，由 `svc.pipeline` 处理。

| 层级 | 标准 |
|---|---|
| L1 | 服务接入表单（工单或维基）存在；值班 SRE 临时分类。 |
| L2 | 结构化接入表单包含必填字段（提议服务 ID、所有者、层级、预期流量、依赖项、部署模式）；路由至定义的审批人；接入记录持久化。 |
| L3 | 接入流程集成 `reg.svc-catalog`、`reg.svc-tier` 和 `reg.svc-owner`；自动生成初始资源需求草案并移交 `svc.requirements`；覆盖率 ≥ 90% 新服务。 |
| L4 | 首次审批通过率 ≥ 0.85；接入至审批 P95 ≤ 24 小时；覆盖率 ≥ 0.99 的新服务接入请求。 |

**覆盖率分母**：所有新服务接入请求。  
**衰减窗口**：365 天。  
**适用范围**：`selected`。 **默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `接入表单存在 AND 临时分类在用` | `结构化接入表单存在 AND 审批人路由定义 AND 接入记录持久化` | `接入集成注册表 AND 需求草案自动生成 AND 覆盖率 ≥ 0.90` | `首次审批通过率 ≥ 0.85 AND 接入至审批 P95 小时 ≤ 24 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 提供包含必填字段的结构化服务接入表单 | svc.intake.01 | reg.svc-catalog.01 |
| 根据层级和资源范围将接入提交路由至定义的审批人 | svc.intake.02 | svc.intake.01, reg.svc-tier.01 |
| 持久化每个接入提交为不可变的接入记录 | svc.intake.03 | svc.intake.01 |
| 将接入流程与 `reg.svc-catalog`、`reg.svc-tier`、`reg.svc-owner` 集成以配置身份/层级/所有权记录 | svc.intake.04 | svc.intake.03, reg.svc-catalog.02, reg.svc-tier.02, reg.svc-owner.01 |
| 从接入自动生成初始资源需求草案并移交 `svc.requirements` | svc.intake.05 | svc.intake.01 |
| 跟踪接入至审批的周期时间作为交付 SLO | svc.intake.06 | svc.intake.03 |

#### svc.requirements — 资源需求目录

> 服务可请求资源的权威目录 — 部署模式、 sizing 规则、按服务配置的资源包 — 加上将需求输入转化为机器可读资源账单的计算器，由 `prv.pipeline` 执行。

| 层级 | 标准 |
|---|---|
| L1 | 部署模式目录文档化（最小 / 标准 / 虚拟机 / 特殊）；按模式的 sizing 规则文档化。 |
| L2 | 容量计算器功能正常（业务 KPI → 模式 + 配额）；资源账单从需求表单自动生成。 |
| L3 | 资源账单项引用 `reg.component-tax` 权威类型并路由至 `prv.pipeline` 按资源层；覆盖率 ≥ 新服务的 90%。 |
| L4 | 推荐接受率 ≥ 0.70；账单生成时间 p95 ≤ 5 分钟；新服务上架覆盖率 ≥ 0.99。 |

**覆盖率分母**: 需要资源的新服务上架请求。  
**衰减窗口**: 365 天。  
**适用范围**: `selected`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `deployment_mode_catalogue_exists AND per_mode_sizing_rules_exist` | `capacity_calculator_functional AND resource_bill_auto_generated` | `bill_references_component_tax AND bill_routes_to_pipeline AND coverage >= 0.90` | `recommendation_accept_rate >= 0.70 AND time_to_bill_p95_minutes <= 5 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为每种模式定义部署模式（最小 / 标准 / 虚拟机 / 特殊）并附带模式合同 | svc.requirements.01 | reg.component-tax.01 |
| 按服务类型定义每种模式的 sizing 规则 | svc.requirements.02 | svc.requirements.01 |
| 提供容量计算器：业务 KPI 输入 → 推荐模式和配额输出 | svc.requirements.03 | svc.requirements.01, svc.requirements.02 |
| 从需求表单和计算器生成机器可读资源账单 | svc.requirements.04 | svc.requirements.03, svc.intake.05 |
| 每个账单项引用 `reg.component-tax` 权威类型 | svc.requirements.05 | svc.requirements.04, reg.component-tax.02 |
| 按资源层将资源账单项路由至 `prv.pipeline` | svc.requirements.06 | svc.requirements.05, prv.pipeline.06 |
| 跟踪推荐接受率作为计算器质量指标 | svc.requirements.07 | svc.requirements.04 |

---

### 层级 4.2: 初始服务栈搭建
 /think

#### svc.cluster — 自动化初始集群设置

> 新服务加入生产环境时的一次性行政工件和注册配置设置：CMDB记录、配置中心条目、代码库连接、域名注册、监控注册。

| 等级 | 标准 |
|---|---|
| L1 | 集群启动具有标准化步骤文档（手动执行）。 |
| L2 | 自动创建4项：CMDB / 配置中心 / 代码仓库 / 域名；覆盖率 ≥ 60%。 |
| L3 | 启动原子化（全成功或全回滚）；新集群自动注册监控/告警/容量；启动状态实时仪表盘；覆盖率 ≥ 90%。 |
| L4 | 覆盖率 ≥ 0.99；零人工干预率 ≥ 0.95；启动P95时长 ≤ 30分钟；失败回滚成功率 ≥ 0.99。 |

**覆盖率分母**: 所有新集群的启动。
**衰减窗口**: 180天。
**适用范围**: `selected`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `cluster_bootstrap_checklist_exists` | `cmdb_config_code_domain_auto_created AND coverage >= 0.60` | `atomic_bootstrap_with_rollback AND auto_monitoring_enrollment AND status_dashboard_exists AND coverage >= 0.90` | `coverage >= 0.99 AND zero_touch_rate >= 0.95 AND bootstrap_p95_minutes <= 30 AND rollback_success_rate >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为所有模块自动创建CMDB部署记录 | svc.cluster.01 | prv.pipeline.06, plt.cmdb.01 |
| 为每个模块自动创建配置中心条目 | svc.cluster.02 | svc.cluster.01 |
| 为每个模块自动更新代码库配置 | svc.cluster.03 | svc.cluster.01 |
| 为新集群自动注册域名 | svc.cluster.04 | svc.cluster.01 |
| 实现集群启动原子性：全成功或全回滚 | svc.cluster.05 | svc.cluster.01, svc.cluster.02, svc.cluster.03, svc.cluster.04 |
| 在创建时自动将新集群注册到监控、告警、容量 | svc.cluster.06 | svc.cluster.01 |
| 在整个过程中在交付仪表盘中显示启动状态 | svc.cluster.07 | svc.cluster.05 |

---

### 第4层.3：自动化验收测试

#### svc.accept-func — 功能验收

> 部署后自动化功能验收 — 健康探针、核心流程冒烟测试、前端测试 — 作为交付要求进行门禁控制。

| 级别 | 标准 |
|---|---|
| L1 | 按服务类型定义验收测试检查清单。 |
| L2 | 部署后自动健康探针；核心用户流程 QA 冒烟测试自动化。 |
| L3 | 前端功能测试自动化；验收报告自动生成并关联到交付记录；验收失败阻断集群交付；覆盖率 ≥ 90%。 |
| L4 | 标签场景测试生成通过率 ≥ 0.80；故障率 < 0.02；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有新集群的交付验收。
**衰减窗口**: 180 天。
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `acceptance_checklist_per_service_type_exists` | `health_probe_automated AND core_qa_smoke_automated` | `fe_functional_test_automated AND acceptance_report_auto_generated AND delivery_blocked_on_failure AND coverage >= 0.90` | `test_generation_pass_rate >= 0.80 AND flake_rate < 0.02 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 按服务类型定义验收测试检查清单 | svc.accept-func.01 | svc.cluster.05 |
| 每次部署后运行自动健康探针 | svc.accept-func.02 | svc.accept-func.01 |
| 为核心用户流程自动化 QA 冒烟测试（功能 + API） | svc.accept-func.03 | svc.accept-func.02 |
| 为运维门户自动化前端功能测试 | svc.accept-func.04 | svc.accept-func.03 |
| 自动生成验收报告并附加到交付记录 | svc.accept-func.05 | svc.accept-func.03 |
| 验收失败时阻断集群交付 | svc.accept-func.06 | svc.accept-func.05 |

#### svc.accept-mon — 监控与告警覆盖接受

> 在新服务被宣布交付前验证监控和告警已就绪：仪表板存在，告警规则处于活动状态，合成告警路由端到端正常。关闭'我们已发布但无人监控'的漏洞。

| 级别 | 标准 |
|---|---|
| L1 | 监控/告警接受检查清单存在。 |
| L2 | 仪表板存在性自动检查；告警规则存在性自动检查。 |
| L3 | 合成告警触发验证；监控覆盖报告在交付检查清单中；缺少覆盖阻止交付。 |
| L4 | 首次尝试接受通过率 ≥ 0.95；推荐采纳率 ≥ 0.50；覆盖 ≥ 0.99。 |

**覆盖分母**: 所有新集群的监控接受项。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `monitoring_acceptance_checklist_exists` | `dashboard_existence_check_automated AND alert_rule_check_automated` | `synthetic_alert_trigger_test_enabled AND monitoring_coverage_report_in_checklist AND delivery_blocked_on_missing` | `first_attempt_pass_rate >= 0.95 AND recommendation_adopt_rate >= 0.50 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 自动化检查：所有新集群所需仪表板存在 | svc.accept-mon.01 | svc.cluster.06, obs.dash.06 |
| 自动化检查：所有新集群所需告警规则处于活动状态且路由正确 | svc.accept-mon.02 | svc.cluster.06, obs.alert-def.05 |
| 告警规则测试：合成触发确认告警到达值班人员 | svc.accept-mon.03 | svc.accept-mon.02 |
| 生成监控覆盖报告并包含在交付检查清单中 | svc.accept-mon.04 | svc.accept-mon.01, svc.accept-mon.02 |
| 若缺少任何所需仪表板或关键告警则阻止交付 | svc.accept-mon.05 | svc.accept-mon.04 |

## 领域 3: 变更与发布管理 (`chg`)

### 层 3.1: 部署流水线

#### chg.cicd — CI/CD 自动化

> 基础 CI/CD：所有工件的版本控制、多环境发布、自动化测试门禁、DORA 指标追踪。

| 层级 | 标准 |
|---|---|
| L1 | 所有变更均在版本控制中；CI 流水线运行（构建/代码检查/测试）；存在多个环境（开发→测试→生产）。 |
| L2 | 测试覆盖率 ≥ 60%；失败阻止发布；DORA 4 指标自动计算。 |
| L3 | 部署脚本幂等；变更失败率 < 15%（DORA 专家级）；部署频率达到每日节奏。 |
| L4 | 变更失败率 < 0.10；变更交付时间 P50 ≤ 24 小时；预发布风险评估精度 ≥ 0.80。 |

**覆盖率分母**: 所有生产服务的代码变更。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `版本控制所有工件 AND CI 流水线存在 AND 多环境存在` | `测试覆盖率 ≥ 0.60 AND 流水线失败门禁开启 AND DORA 指标计算` | `部署脚本幂等 AND 变更失败率 < 0.15` | `变更失败率 < 0.10 AND 变更交付时间 P50 小时 ≤ 24 AND 风险预测精度 ≥ 0.80` |

| 技能 | ID | 需要 |
|---|---|---|
| 将所有部署工件存储在版本控制中 | chg.cicd.01 | — |
| 每次提交运行 CI 流水线：构建、代码检查、测试 | chg.cicd.02 | chg.cicd.01 |
| 通过多个环境发布：开发 → 测试 → 生产 | chg.cicd.03 | chg.cicd.02 |
| 在自动化测试套件（覆盖率 ≥ 60%）上设置流水线门禁 | chg.cicd.04 | chg.cicd.02 |
| 构建失败时阻止发布到下个环境 | chg.cicd.05 | chg.cicd.03, chg.cicd.04 |
| 使部署脚本幂等并文档化 | chg.cicd.06 | chg.cicd.01 |
| 将变更失败率作为 DORA 指标追踪 | chg.cicd.07 | chg.cicd.03 |
| 将部署频率作为 DORA 指标追踪 | chg.cicd.08 | chg.cicd.03 |
| 将变更交付时间作为 DORA 指标追踪 | chg.cicd.09 | chg.cicd.03 |

#### chg.deploy — 部署策略

> 分阶段部署策略（滚动 / 蓝绿 / 金丝雀）配合指标门禁和自动回滚。通过特性标志将部署与发布解耦。

| 级别 | 标准 |
|---|---|
| L1 | 滚动部署（非一次性替换）。 |
| L2 | 支持蓝绿和金丝雀部署；覆盖率 ≥ 60%。 |
| L3 | 金丝雀部署基于指标自动门禁；SLO 越界触发自动回滚；特性标志解耦部署与发布；覆盖率 ≥ 90%。 |
| L4 | 自动回滚 P50 ≤ 120 秒；覆盖率 ≥ 0.99；策略推荐接受率 ≥ 0.75 且变更失败率无退化。 |

**覆盖率分母**: 所有生产服务的部署。
**衰减窗口**: 180 天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `rolling_deployment_configured` | `blue_green_supported AND canary_supported AND coverage >= 0.60` | `canary_metric_gate_enabled AND auto_rollback_on_slo_breach AND feature_flag_exists AND coverage >= 0.90` | `auto_rollback_p50_seconds <= 120 AND strategy_recommendation_accept_rate >= 0.75 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 执行滚动部署：非一次性替换 | chg.deploy.01 | chg.cicd.03 |
| 支持蓝绿部署实现零停机发布 | chg.deploy.02 | chg.deploy.01 |
| 支持金丝雀部署：流量逐步迁移 | chg.deploy.03 | chg.deploy.01 |
| 通过自动化指标阈值门禁金丝雀推广 | chg.deploy.04 | chg.deploy.03 |
| 部署期间 SLO 阈值越界时触发自动回滚 | chg.deploy.05 | chg.deploy.04 |
| 通过特性标志解耦部署与特性激活 | chg.deploy.06 | chg.cicd.03 |
| 提供 A/B 测试基础设施用于产品特性验证 | chg.deploy.07 | chg.deploy.06 |

---

### 层 3.2: 变更风险管控
 /think

#### chg.risk — 变更前风险评估

> 风险评分、变更窗口策略、SLO预算门禁及审批流程在执行高风险变更前应用。v1.4新增实时环境健康门禁（评审项）和通过`biz.change-calendar`实现的业务周期感知。

| 级别 | 标准 |
|---|---|
| L1 | 变更类型分类存在；变更窗口策略定义。 |
| L2 | 风险评分计算；变更前检查清单；自动通知；覆盖率 ≥ 60% 高风险服务。 |
| L3 | SLO 门禁（错误预算耗尽阻止发布）；多级审批；实时环境健康门禁（生产环境已异常则阻止）；覆盖率 ≥ 90%具有SLO的服务。 |
| L4 | 风险预测召回率 ≥ 0.85 对比标记的高风险变更集；窗口推荐接受率 ≥ 0.70；业务周期日历集成激活（通过`biz.change-calendar`）；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有对T0/T1服务的变更 (`reg.svc-tier`)。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `change_type_classification_exists AND change_window_policy_exists` | `risk_score_calculated AND precheck_checklist_exists AND auto_announcement_configured AND coverage >= 0.60` | `slo_gated_deployment_enabled AND approval_workflow_exists AND realtime_env_health_gate_active AND coverage >= 0.90` | `risk_prediction_recall >= 0.85 AND window_recommendation_accept_rate >= 0.70 AND business_calendar_integration_active AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 分类变更类型: 版本 / 配置 / 集群退役 | chg.risk.01 | reg.event-tax.02 |
| 强制变更窗口策略: 限制高风险变更至维护窗口 | chg.risk.02 | chg.risk.01 |
| 根据变更类型、影响面、服务层级计算风险评分 | chg.risk.03 | chg.risk.01, reg.svc-tier.01 |
| 高风险变更需执行变更前检查清单 | chg.risk.04 | chg.risk.02, chg.risk.03 |
| 变更执行前自动发送发布通知给相关方 | chg.risk.05 | chg.risk.01 |
| 当错误预算耗尽时通过SLO 门禁阻止发布 | chg.risk.06 | chg.risk.03, rel.slo.06 |
| 强制执行定义审批角色的变更审批流程 | chg.risk.07 | chg.risk.03 |
| 实时环境健康门禁: 生产环境已异常则阻止变更（v1.4新增） | chg.risk.08 | chg.risk.06, obs.alert-def.04 |
| 集成业务周期日历以阻止业务关键窗口期间变更（v1.4新增） | chg.risk.09 | chg.risk.02, biz.change-calendar.02 |

#### chg.verify — 变更验证与回滚

> 部署后验证（烟雾测试、基线对比）和回滚规范。

| 层级 | 标准 |
|---|---|
| L1 | 部署后存在手动验证步骤；具备手动回滚能力。 |
| L2 | 自动化烟雾测试；15分钟基线对比；一键回滚；变更记录与可观测性时间线关联。 |
| L3 | 定义自动回滚触发条件；每月测试回滚；每个变更记录链接可用性仪表板。 |
| L4 | 自动回滚决策P95 ≤ 60秒；指标预测MAE < 基线MAE的50%；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有生产服务的部署变更。  
**衰减窗口**: 90天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_verification_step_exists AND manual_rollback_capability_exists` | `smoke_test_automated AND baseline_comparison_enabled AND one_click_rollback_exists AND coverage >= 0.60` | `auto_rollback_trigger_defined AND rollback_tested_monthly AND change_events_in_obs_timeline AND coverage >= 0.90` | `auto_rollback_decision_p95_seconds <= 60 AND metric_prediction_mae_ratio < 0.5 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 每次部署后立即运行自动化烟雾测试 | chg.verify.01 | chg.cicd.03 |
| 部署后对比15分钟内指标与部署前基线 | chg.verify.02 | chg.verify.01 |
| 定义回滚触发条件：错误率激增或延迟突破时自动回滚 | chg.verify.03 | chg.verify.02 |
| 从部署仪表板提供一键手动回滚 | chg.verify.04 | chg.verify.01 |
| 至少每月在预发布环境测试回滚流程 | chg.verify.05 | chg.verify.04 |
| 从每个活跃变更记录链接可用性仪表板 | chg.verify.06 | obs.dash.01 |
| 将变更事件与指标异常在可观测性时间线中关联 | chg.verify.07 | obs.dash.01, chg.verify.02 |

---

### 层 3.3: 配置管理

#### chg.config — 配置版本控制与漂移预防

> 配置即代码，结合持续漂移检测。v1.4版本通过集成 `sec.secrets` 强化安全性，防止明文密钥出现在配置中。

| 层级 | 标准 |
|---|---|
| L1 | 所有配置存储在版本控制中；需经过审核/审批流程。 |
| L2 | CMDB 记录预期配置状态；应用前进行模式校验；覆盖率 ≥ 60%。 |
| L3 | 持续漂移检测；漂移告警；漂移与故障时间线关联；CI 策略门禁；密钥从 vault 获取（非明文）；开发者本地策略即代码（pre-commit）生效；覆盖率 ≥ 90%。 |
| L4 | 漂移至修复的 P95 响应时间 ≤ 30 分钟；基线漂移召回率 ≥ 0.80；提交的配置中无明文密钥；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有生产服务的配置项。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `config_in_vcs AND review_approval_required` | `cmdb_config_state_recorded AND schema_validation_before_apply AND coverage >= 0.60` | `drift_detection_continuous AND drift_alert_active AND drift_in_incident_timeline AND policy_as_code_in_ci AND secrets_via_vault AND developer_local_policy_active AND coverage >= 0.90` | `drift_to_remediation_p95_minutes <= 30 AND baseline_drift_recall >= 0.80 AND zero_plaintext_secrets AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 将所有配置存储在版本控制中（配置即代码） | chg.config.01 | — |
| 应用配置变更前需经过审核和审批 | chg.config.02 | chg.config.01 |
| 在 CMDB 中记录所有服务的预期配置状态 | chg.config.03 | chg.config.01, plt.cmdb.01 |
| 每次应用前运行自动化配置校验 | chg.config.04 | chg.config.01 |
| 持续对比实际状态与声明状态以检测配置漂移 | chg.config.05 | chg.config.03, chg.config.04 |
| 当实际配置偏离声明状态时触发配置漂移告警 | chg.config.06 | chg.config.05 |
| 将配置变更与故障时间线关联以支持根本原因分析 | chg.config.07 | chg.config.05 |
| 在 CI/CD 流水线中通过策略即代码门禁配置变更 | chg.config.08 | chg.config.04 |
| 集成 `sec.secrets`：配置引用 vault 路径，不使用明文（v1.4 新增） | chg.config.09 | chg.config.04, sec.secrets.04 |
| 将策略即代码左移至开发者本地（pre-commit 钩子 / IDE）（v1.4 新增） | chg.config.10 | chg.config.08 |

## 领域 5: 容量与资源管理 (`cap`)

> 注意："容量"在此领域名称中指的是运营资源容量（CPU / 内存 / 安全边际），与框架的评估单位"能力"不同。`cap.*`能力名称保留"容量"一词即为此原因。

### 层 5.1: 容量定义

#### cap.registry — 容量指标注册表

> 每种组件类型的容量指标标准注册表：应测量什么、在哪里读取、红色警戒线的定义是什么。

| 层级 | 标准 |
|---|---|
| L1 | 每种组件类型的关键容量指标定义已文档化。 |
| L2 | 每项指标按严重程度定义告警阈值；区分时间维度（峰值 vs. 平均值）。 |
| L3 | 定义被监控平台和预算工具共同消费；新组件上线前触发容量定义流程。 |
| L4 | 动态阈值误报率 ≤ 0.05；阈值推荐接受率 ≥ 0.70；注册组件类型的覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有组件类型的关键容量指标 (`reg.component-tax`)。  
**衰减窗口**: 365 天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `capacity_metric_registry_doc_exists` | `alert_thresholds_defined_per_metric AND time_dimension_captured` | `registry_consumed_by_monitoring_and_budget AND new_service_trigger_process_exists` | `dynamic_threshold_false_positive_rate <= 0.05 AND threshold_recommendation_accept_rate >= 0.70 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为每种组件类型定义关键容量指标 | cap.registry.01 | obs.golden.02, obs.golden.03, reg.component-tax.01 |
| 为每项指标在每个严重程度级别定义告警阈值 | cap.registry.02 | cap.registry.01, obs.alert-def.01 |
| 捕获时间维度：峰值阈值 vs. 平均阈值 | cap.registry.03 | cap.registry.02 |
| 在监控平台和预算工具中消费容量指标定义 | cap.registry.04 | cap.registry.01 |
| 在新服务类型上线前触发容量定义流程 | cap.registry.05 | cap.registry.01 |

---

### 层 5.2: 容量检查
 /think

#### cap.inspect — 持续容量健康监控

> 针对已注册指标进行持续容量健康监控。当前时刻的“我们是否有空间？”能力。

| 层级 | 标准 |
|---|---|
| L1 | 存在手动容量健康检查报告。 |
| L2 | 容量检查报告自动生成功能（每日/每周）；30/60/90天利用率趋势；覆盖率 ≥ 60%。 |
| L3 | 阈值前异常检测；容量健康评分仪表盘；异常自动创建工单；覆盖率 ≥ 90%。 |
| L4 | 资源耗尽预测时间范围 ≥ 30 天；预测均方误差 ≤ 15%；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有层级容量指标，涵盖所有生产服务。
**衰减窗口**: 90 天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `manual_capacity_report_exists` | `auto_report_generated AND utilization_trend_90days AND coverage >= 0.60` | `pre_threshold_anomaly_detection_active AND health_score_dashboard AND auto_ticket_on_anomaly AND coverage >= 0.90` | `exhaustion_prediction_horizon_days >= 30 AND prediction_mae_pct <= 15 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 每日和每周自动生成容量检查报告 | cap.inspect.01 | cap.registry.01 |
| 显示服务和组件 30/60/90 天利用率趋势 | cap.inspect.02 | cap.inspect.01 |
| 在阈值突破前检测并告警容量异常 | cap.inspect.03 | cap.inspect.02, cap.registry.02 |
| 在仪表盘中展示服务容量健康评分 | cap.inspect.04 | cap.inspect.02 |
| 自动创建需要人工处理的容量异常工单 | cap.inspect.05 | cap.inspect.03 |
| 确保检查覆盖所有层级：业务 QPS + 所有基础设施组件 | cap.inspect.06 | cap.inspect.01 |

---

### 层级 5.3: 容量预测

#### cap.forecast — 需求预测

> 基于容量基线的需求预测。

| 等级 | 标准 |
|---|---|
| L1 | 存在手动历史增长趋势评审流程。 |
| L2 | 对计划峰值进行容量估算；配置水平/垂直自动扩展；覆盖率 ≥ 60% T0/T1 服务。 |
| L3 | 使用统计预测模型；发布前进行负载测试；基于 SLO 的容量缓冲目标。 |
| L4 | 预测 MAPE ≤ 15%；自动扩展操作精度 ≥ 0.85；覆盖率 ≥ 0.99 T0/T1。 |

**覆盖率分母**: 所有 T0/T1 服务的容量规划。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `historical_growth_review_process_exists` | `event_capacity_estimate_doc_exists AND auto_scaling_configured AND coverage >= 0.60` | `statistical_forecast_model_exists AND load_test_pre_launch_executed AND slo_driven_headroom_target` | `forecast_mape_pct <= 15 AND auto_scaling_action_precision >= 0.85 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 定期评审历史增长趋势 | cap.forecast.01 | cap.inspect.02 |
| 为计划峰值事件手动生成容量估算 | cap.forecast.02 | cap.forecast.01 |
| 为所有关键服务配置水平和垂直自动扩展 | cap.forecast.03 | cap.inspect.03 |
| 构建统计需求预测模型（峰值事件 vs. 自然增长） | cap.forecast.04 | cap.forecast.01 |
| 在主要发布前进行负载测试并验证容量缓冲 | cap.forecast.05 | cap.forecast.02 |
| 设置基于 SLO 的容量缓冲目标：容量缓冲保护错误预算 | cap.forecast.06 | cap.forecast.03, rel.slo.05 |
| 将容量预测集成到发布和项目规划中 | cap.forecast.07 | cap.forecast.04 |
| 实施基于领先指标的自动扩展 | cap.forecast.08 | cap.forecast.04, cap.forecast.03 |

---

### 层 5.4: FinOps & 成本管理

#### cap.cost — 云成本可见性

> 按服务、团队和环境进行云成本归属和可见性。v1.4 重构 L4：持续资源利用率替代季度节省百分比（审查项 — 节省是可耗尽的；利用率是稳态的）。

| 层级 | 标准 |
|---|---|
| L1 | 资源标记标准存在；基础成本报告可访问。 |
| L2 | 计费/回扣模型；月度成本报告分发；≥ 85% 的支出归属。 |
| L3 | 季度资源优化建议；成本异常尖峰告警；单位经济性可计算；RI/Savings Plan 季度审查。 |
| L4 | 集群 CPU p99 利用率 ≥ 0.50 持续；空闲资源自动回收率 ≥ 0.80；建议接受率 ≥ 0.60；成本归属覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有生产资源支出。  
**衰减窗口**：90 天。  
**适用范围**：`all`。 **默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `resource_tagging_standard_exists AND basic_cost_report_accessible` | `chargeback_or_showback_model_exists AND monthly_reports_distributed AND cost_attribution >= 0.85` | `rightsizing_quarterly_exists AND anomaly_alert_active AND unit_economics_calculable AND commitment_review_executed` | `cluster_cpu_p99_utilization >= 0.50 AND idle_resource_auto_reclaim_rate >= 0.80 AND recommendation_accept_rate >= 0.60 AND cost_attribution >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 通过资源标记按团队和服务分配成本 | cap.cost.01 | reg.svc-owner.01 |
| 将 ≥ 85% 的总云支出归属到所有者 | cap.cost.02 | cap.cost.01 |
| 将月度成本报告分发给服务所有者 | cap.cost.03 | cap.cost.01 |
| 激活计费/回扣模型 | cap.cost.04 | cap.cost.03 |
| 每季度展示资源优化建议 | cap.cost.05 | cap.cost.02 |
| 每季度审查基于承诺的折扣覆盖率 | cap.cost.06 | cap.cost.02 |
| 检测成本异常：在意外支出尖峰时告警 | cap.cost.07 | cap.cost.01 |
| 跟踪每单位成本：每请求、每用户、每交易 | cap.cost.08 | cap.cost.04 |

#### cap.budget — 预算管理

> 预算设置、跟踪及对归属成本的执行。

| 层级 | 标准 |
|---|---|
| L1 | 团队和服务级别的年度预算。 |
| L2 | 按月对比预算与实际消耗；80%消耗时触发告警；存在配额管理。 |
| L3 | 预算预测偏差 < 10%；预算超支触发容量/资源优化审查。 |
| L4 | 预算预测偏差 < 0.05；成本优化工作在路线图中作为优先级；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有团队/服务的预算执行。
**衰减窗口**: 90 天。
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `annual_budget_set_per_team` | `monthly_budget_vs_actual_review AND 80pct_alert_active AND quota_management_exists` | `budget_forecast_variance < 0.10 AND budget_breach_triggers_review` | `budget_forecast_variance < 0.05 AND cost_optimization_on_roadmap AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 为每个团队和服务设置年度预算 | cap.budget.01 | cap.cost.03 |
| 按月审查预算与实际消耗；80%消耗时触发告警 | cap.budget.02 | cap.budget.01 |
| 在平台中按服务执行配额管理 | cap.budget.03 | cap.budget.01 |
| 预测预算并确保目标偏差 < 10% | cap.budget.04 | cap.budget.02 |
| 预算超支时触发容量和资源优化审查 | cap.budget.05 | cap.budget.02 |
| 将成本优化工作作为优先级纳入工程路线图跟踪 | cap.budget.06 | cap.budget.05, cap.cost.05 |

## 领域 2: 故障管理 (`inc`)

### 层 2.1: 故障检测

#### inc.detect — 主动检测

> 内部检测能力 — 告警加上持续的合成探测。MTTD 是核心指标；内部检测率与客户报告率的对比是质量信号。

| 层级 | 标准 |
|---|---|
| L1 | 告警配置完成；MTTD 手动跟踪；内部检测能力存在。 |
| L2 | 合成探测持续运行；MTTD 自动计算并展示趋势仪表盘；客户报告率被跟踪。 |
| L3 | 领先指标异常检测；MTTD 趋势持续优化；内部检测率 > 客户报告率。 |
| L4 | 内部检测率 ≥ 0.95 的 T0/T1；MTTD p50 ≤ 60 秒；针对标记故障集的预测提前时间 ≥ 5 分钟且精确度 ≥ 0.70。 |

**覆盖率分母**: 所有 T0/T1 故障 — 内部检测率 vs. 客户报告率。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `alerting_configured AND mttd_tracked_manually` | `synthetic_probes_running AND mttd_auto_calculated AND customer_report_rate_tracked` | `leading_indicator_detection_enabled AND mttd_trend_improving AND internal_detection_rate > customer_report_rate` | `internal_detection_rate >= 0.95 AND mttd_p50_seconds <= 60 AND prediction_precision >= 0.70 AND prediction_lead_time_minutes >= 5` |

| 技能 | ID | 需要 |
|---|---|---|
| 在客户报告之前主动检测故障 | inc.detect.01 | obs.alert-def.01 |
| 为所有面向用户的端点持续运行合成探测 / 拨测 | inc.detect.02 | inc.detect.01 |
| 按故障跟踪和分析 MTTD 趋势 | inc.detect.03 | inc.detect.01 |
| 在 SLO 超限时通过异常检测标记领先指标 | inc.detect.04 | obs.alert-def.04 |
| 将客户报告故障率作为质量指标进行跟踪 | inc.detect.05 | inc.detect.03 |

---

### 层 2.2：故障响应

#### inc.lifecycle — 故障生命周期管理

> 标准化严重级别、值班轮换、故障指挥官角色、升级路径和MTTR跟踪。v1.4区分了重大故障管理（SEV0/SEV1）与普通故障，具有独立的指挥链和决策支持。

| 级别 | 标准 |
|---|---|
| L1 | 定义了严重级别（SEV0–SEV3）；手动值班轮换；存在故障记录。 |
| L2 | 定义了升级路径；定义了故障指挥官角色；SEV0/SEV1自动通知相关方；MTTR自动计算并按月趋势分析。 |
| L3 | 定期实践战情室流程；自动恢复操作手册覆盖前五大故障类型；SEV0/SEV1遵循独立指挥链并配备决策支持工具包；MTTR持续优化。 |
| L4 | 平均SEV1 MTTR ≤ 30分钟；自动恢复操作手册数量 ≥ 10（覆盖主流模式）；24小时内自动生成复盘草案率 ≥ 0.90，且与 `aio.quality` 协议达成率 ≥ 0.80。 |

**覆盖率分母**：所有SEV0/SEV1故障。  
**衰减窗口**：180天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `severity_levels_doc_exists AND oncall_roster_exists AND incident_records_exist` | `escalation_path_exists AND auto_notification_configured AND mttr_auto_calculated` | `war_room_process_practiced AND auto_remediation_playbooks_count >= 5 AND major_incident_distinct_command_chain` | `mean_sev1_mttr_minutes <= 30 AND auto_remediation_playbooks_count >= 10 AND auto_postmortem_draft_rate >= 0.90 AND aio_quality_agreement >= 0.80` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义故障严重级别分类：SEV0 / SEV1 / SEV2 / SEV3 | inc.lifecycle.01 | reg.event-tax.01 |
| 建立值班轮换机制（含主联系人和备用联系人） | inc.lifecycle.02 | inc.lifecycle.01 |
| 文档化升级路径：L1 → L2 → EM | inc.lifecycle.03 | inc.lifecycle.02 |
| 定义故障指挥官角色 | inc.lifecycle.04 | inc.lifecycle.01 |
| 在声明SEV0/SEV1时自动触发相关方通知 | inc.lifecycle.05 | inc.lifecycle.01 |
| 文档化并实践战情室 / 桥接会议流程 | inc.lifecycle.06 | inc.lifecycle.04 |
| 跟踪并分析故障及服务的MTTR月度趋势 | inc.lifecycle.07 | inc.lifecycle.01 |
| 构建针对高频故障模式的自动恢复操作手册 | inc.lifecycle.08 | inc.lifecycle.07 |
| 运营SEV0/SEV1的独立指挥链（v1.4新增） | inc.lifecycle.09 | inc.lifecycle.04, inc.lifecycle.06 |

#### inc.comms — 故障通讯

> 活跃故障的信息主干。v1.4版本将通讯完整性与自愈率进行配对，使指标衡量的是故障*避免*，而不仅仅是良好通讯的故障。

| 层级 | 标准 |
|---|---|
| L1 | 按严重程度定义的利益相关者通知列表；存在公开状态页面。 |
| L2 | 在声明SEV0/SEV1时自动通知利益相关者；声明后15分钟内更新状态页面；按严重程度设置专用通讯渠道。 |
| L3 | 按场景定义客户通讯模板；多渠道广播；通讯频率政策文档化并强制执行；通讯记录归档；覆盖率 ≥ 0.95 SEV0/SEV1。 |
| L4 | 到达利益相关者p95 ≤ 5分钟；状态页面首次更新p95 ≤ 15分钟；通讯完整性审计 ≥ 0.95；**配对指标：匹配故障模式的自愈率 ≥ 0.30**（NEW v1.4）；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有SEV0/SEV1故障。
**衰减窗口**: 90天。
**适用范围**: `all`。**默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `按严重程度定义的利益相关者通知列表存在 AND 公开状态页面存在` | `声明SEV0/SEV1时自动通知利益相关者 AND 状态页面在15分钟内更新 AND 按严重程度设置专用通讯渠道` | `存在客户通讯模板 AND 多渠道广播 AND 频率政策强制执行 AND 通讯记录归档 AND 覆盖率 ≥ 0.95` | `到达利益相关者p95分钟 ≤ 5 AND 状态页面首次更新p95分钟 ≤ 15 AND 通讯完整性审计 ≥ 0.95 AND 自愈率 ≥ 0.30 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 所需技能 |
|---|---|---|
| 按严重程度定义包含渠道和角色的利益相关者通知列表 | inc.comms.01 | inc.lifecycle.01 |
| 在声明SEV0/SEV1后5分钟内自动通知利益相关者 | inc.comms.02 | inc.comms.01, inc.lifecycle.05 |
| 运营具有文档化更新频率的面向客户的公开状态页面 | inc.comms.03 | inc.lifecycle.01 |
| 在声明SEV0/SEV1后15分钟内自动更新状态页面 | inc.comms.04 | inc.comms.03 |
| 按严重程度定义专用通讯渠道 | inc.comms.05 | inc.lifecycle.06 |
| 文档化并强制执行故障期间的更新频率 | inc.comms.06 | inc.comms.05 |
| 按场景维护客户通讯模板 | inc.comms.07 | inc.comms.03 |
| 将所有通讯记录与故障时间线一同归档 | inc.comms.08 | inc.comms.06 |

#### inc.oncall — 值班管理

> 可持续的值班：轮转卫生、告警噪音预算执行、操作手册维护、倦怠监控。v1.4 新增明确的值班公平性（参见 G 项 —— 跨时区/资历/休假的公平性）。

| 级别 | 标准 |
|---|---|
| L1 | 正式的值班轮转；主/副值班联系人；维护前10名操作手册。 |
| L2 | 跟踪值班负载（告警次数/班次）；设定噪音预算目标；每次新故障后更新操作手册。 |
| L3 | 执行噪音预算（≤ 3 可行动告警/班次）；全球轮转；值班复盘常态化；监控倦怠信号；覆盖率公平性 ≤ 1.5× 方差。 |
| L4 | 可行动告警/班次 p95 ≤ 3 持续 90 天；倦怠评分 < 0.20；值班负载预测 MAE ≤ 1.5 告警/班次；覆盖率公平性 ≤ 1.2× 方差（滚动 12 个月）。 |

**覆盖率分母**：所有生产服务的 7×24 值班覆盖。  
**衰减窗口**：90 天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `oncall_roster_exists AND primary_secondary_configured AND top10_runbooks_exist` | `oncall_load_metrics_tracked AND noise_budget_target_set` | `noise_budget_met_3_pages_per_shift AND global_rotation_exists AND retro_cadence_exists AND burnout_monitoring_active AND coverage_equity_variance <= 1.5` | `actionable_pages_p95_per_shift <= 3 AND burnout_score < 0.20 AND oncall_load_forecast_mae <= 1.5 AND coverage_equity_variance <= 1.2` |

| 技能 | ID | 需要 |
|---|---|---|
| 执行正式的值班轮转，包含主/副值班覆盖 | inc.oncall.01 | inc.lifecycle.02 |
| 文档化值班政策：响应时间 SLA、补偿、升级机制 | inc.oncall.02 | inc.oncall.01 |
| 维护各服务前10名故障类型的操作手册 | inc.oncall.03 | inc.oncall.01 |
| 跟踪工程师值班负载：告警次数/班次、总工时 | inc.oncall.04 | inc.oncall.01 |
| 执行告警噪音预算：目标 ≤ 3 可行动告警/班次 | inc.oncall.05 | obs.alert-def.06, inc.oncall.04 |
| 为全球分布式团队提供全球轮转 | inc.oncall.06 | inc.oncall.01 |
| 每次新故障后更新操作手册 | inc.oncall.07 | inc.oncall.03 |
| 每个轮转周期后进行值班复盘 | inc.oncall.08 | inc.oncall.04 |
| 监控倦怠信号：离职率、升级率、告警到解决比 | inc.oncall.09 | inc.oncall.04, inc.oncall.08 |
| 测量跨时区、资历、休假的覆盖率公平性（新增 v1.4 G） | inc.oncall.10 | inc.oncall.04, tm.staffing.04 |

---

### 层 2.3：故障诊断（根本原因分析）  
 /think

#### inc.rca — 根因分析工具

> 结构化根因分析流程（告警 → 拓扑 → 追踪 → 日志）结合统计关联、模式挖掘和架构债务追踪。

| 层级 | 标准 |
|---|---|
| L1 | 存在标准根因分析模板；用于 SEV0/SEV1；事后分析数据库存在。 |
| L2 | 结构化根因分析流程；统计关联可用；事后分析数据库可搜索。 |
| L3 | SEV0/SEV1 根因分析在 24 小时内发布；季度跨事件模式分析；架构债务待办事项追踪。 |
| L4 | 根因分析前 1 项准确率 ≥ 0.65（与 `aio.quality` 审核者一致率 ≥ 0.80）；自动草稿发布 P50 ≤ 60 分钟；季度债务燃烧率追踪。 |

**覆盖范围分母**: 所有 SEV0/SEV1 故障。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `rca_template_exists AND sev0sev1_rca_completion_rate > 0` | `structured_rca_workflow_exists AND statistical_correlation_available AND postmortem_db_searchable` | `rca_24h_completion_rate >= 1.0 AND quarterly_pattern_review_executed AND debt_backlog_tracked` | `rca_top1_accuracy >= 0.65 AND aio_quality_agreement >= 0.80 AND auto_draft_publish_p50_minutes <= 60 AND debt_burn_rate_tracked` |

| 技能 | ID | 需要 |
|---|---|---|
| 为所有 SEV0/SEV1 故障使用标准根因分析模板 | inc.rca.01 | inc.lifecycle.01 |
| 实现结构化根因分析流程：告警 → 拓扑 → 节点 → 追踪 → 日志 | inc.rca.02 | obs.topo.05, inc.rca.01 |
| 提供统计关联以排序根因 | inc.rca.03 | inc.rca.02 |
| 将根因分析结果存储在可搜索的事后分析数据库中 | inc.rca.04 | inc.rca.01 |
| 在故障解决后 24 小时内完成并发布根因分析 | inc.rca.05 | inc.rca.04 |
| 每季度展示跨故障的重复根因模式 | inc.rca.06 | inc.rca.04 |
| 跟踪从根因分析中提出的架构债务项到工程待办事项 | inc.rca.07 | inc.rca.06 |

---

### 层 2.4: 事后分析与学习

#### inc.postmortem — 故障复盘流程

> 无责复盘，包含 SLO 影响量化、行动项跟踪和季度跨故障模式回顾。v1.4 版本结合 AI 草稿接受与质量评估。

| 层级 | 标准 |
|---|---|
| L1 | 无责复盘模板；用于 SEV0/SEV1；完成率 > 0%。 |
| L2 | 量化 SLO 影响（错误预算消耗）；行动项跟踪至完成；复盘内容公开可检索。 |
| L3 | 季度跨故障模式回顾；SOP 或需求自动生成；SEV0/SEV1 完成率 = 100%；MTBF 跟踪滚动 90 天。 |
| L4 | SEV0/SEV1 24 小时内完成率 ≥ 0.95；跨故障模式召回率 ≥ 0.80（对比回溯审计）；AI 草稿接受率 ≥ 0.60 且 `aio.quality` 审核者一致性 ≥ 0.80。 |

**覆盖范围分母**：所有 SEV0/SEV1 故障。  
**衰减窗口**：90 天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `postmortem_template_exists AND sev0sev1_completion_rate > 0` | `error_budget_impact_quantified AND action_items_tracked AND postmortem_db_public` | `quarterly_pattern_review_executed AND auto_requirement_generation_exists AND sev0sev1_completion_rate = 1.0` | `sev0sev1_within_24h_completion_rate >= 0.95 AND pattern_recall >= 0.80 AND draft_acceptance_rate >= 0.60 AND aio_quality_agreement >= 0.80` |

| 技能 | ID | 需要 |
|---|---|---|
| 为所有 SEV0/SEV1 故障使用无责复盘模板 | inc.postmortem.01 | inc.rca.01 |
| 在每次复盘中量化 SLO 影响（错误预算消耗） | inc.postmortem.02 | inc.postmortem.01 |
| 分配行动项并指定负责人和截止日期；跟踪至完成 | inc.postmortem.03 | inc.postmortem.01 |
| 在可检索仓库中组织范围共享复盘内容 | inc.postmortem.04 | inc.postmortem.01 |
| 每季度进行跨故障模式回顾 | inc.postmortem.05 | inc.postmortem.04 |
| 从重复模式自动生成新 SOP 条目或工程需求 | inc.postmortem.06 | inc.postmortem.05, kb.rag.04 |
| 跟踪服务 MTBF 滚动 90 天窗口 | inc.postmortem.07 | inc.postmortem.02 |

---

### 层 2.5：客户可靠性  *(NEW v1.4 from G)*  
 /think

#### inc.customer — 客户可靠性承诺

> 面向客户的可靠性承诺：服务信用政策执行、客户复盘交付、SLA与SLO漂移跟踪。这是事件响应兑现的“我们对客户的责任”层。

| 等级 | 标准 |
|---|---|
| L1 | 服务信用政策文档化；按需手动交付客户复盘。 |
| L2 | 在SEV0/SEV1事件上自动触发信用资格分析；客户复盘模板；覆盖率 ≥ 0.60受影响客户事件。 |
| L3 | 每月跟踪SLA与SLO漂移；5个工作日内自动交付客户复盘；事件后30天内申请信用；覆盖率 ≥ 0.90。 |
| L4 | SLA与SLO漂移 < 0.02持续；客户复盘p95交付 ≤ 5个工作日；信用争议率 < 0.05；覆盖率 ≥ 0.99受影响客户。 |

**覆盖率分母**: 所有对客户SLA有影响的SEV0/SEV1事件。  
**衰减窗口**: 180天。  
**适用范围**: `selected`（仅面向客户平台）。  
**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `service_credit_policy_documented AND manual_customer_postmortem_on_request` | `auto_credit_eligibility_analysis AND customer_postmortem_template AND coverage >= 0.60` | `sla_vs_slo_drift_monthly_tracked AND auto_customer_postmortem_5bd AND credit_application_30d AND coverage >= 0.90` | `sla_vs_slo_drift < 0.02 AND customer_postmortem_p95_bd <= 5 AND credit_dispute_rate < 0.05 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 按SLA层级文档化服务信用政策 | inc.customer.01 | rel.slo.02 |
| 在SEV0/SEV1事件中自动触发信用资格分析并评估客户影响 | inc.customer.02 | inc.customer.01, biz.incident-impact.02 |
| 运营客户复盘模板及交付流程 | inc.customer.03 | inc.postmortem.01 |
| 每月跟踪SLA与SLO漂移；标记SLA违约风险 | inc.customer.04 | inc.customer.01, rel.slo.05 |
| 在事件解决后30天内申请信用 | inc.customer.05 | inc.customer.02 |
| 跟踪信用争议率作为质量信号 | inc.customer.06 | inc.customer.05 |

## 领域 7: 应急运维与SOP管理 (`emg`)

### 层 7.1: SOP库

#### emg.sop-lib — SOP 编写与生命周期管理

> SOP 库的编写标准、生命周期和所有权管理。v1.4 版本将 AI 草稿接受与质量相结合。

| 级别 | 标准 |
|---|---|
| L1 | 标准化的 SOP 模板；SOP 数据库全文可搜索。 |
| L2 | SOP 版本控制；审批流程；覆盖率 ≥ 70% 告警类型。 |
| L3 | 每次新型故障后审查并更新 SOP（通过 `kb.lifecycle.03`）；SOP 覆盖率报告；覆盖率 ≥ 90%。 |
| L4 | AI 草稿接受率 ≥ 0.50 与 `aio.quality` 审核者一致性 ≥ 0.80 配对；SOP 质量分数 p50 ≥ 0.80；覆盖率 ≥ 0.99 的已注册告警类型。 |

**覆盖率分母**: 所有定义的告警类型 (`reg.alert-tax`)。  
**衰减窗口**: 90 天。  
**适用范围**: `all`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `sop_template_standardized AND sop_db_searchable` | `sop_version_control_exists AND approval_workflow_exists AND coverage >= 0.70` | `post_incident_sop_review_via_kb_lifecycle AND sop_coverage_report_generated AND coverage >= 0.90` | `ai_draft_acceptance_rate >= 0.50 AND aio_quality_agreement >= 0.80 AND sop_quality_score_p50 >= 0.80 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 标准化 SOP 模板：SOP ID、告警 ID、前置条件、操作步骤、升级、回滚 | emg.sop-lib.01 | inc.lifecycle.01, reg.event-tax.03 |
| 每个 SOP 定义并发策略：最大并行执行、断路阈值 | emg.sop-lib.02 | emg.sop-lib.01 |
| 通过可审计变更历史版本控制 SOP | emg.sop-lib.03 | emg.sop-lib.01 |
| 强制 SOP 审批流程：作者 → 同事评审 → SRE 主管签字 | emg.sop-lib.04 | emg.sop-lib.03 |
| 每次新型故障后审查并验证 SOP | emg.sop-lib.05 | emg.sop-lib.04, inc.postmortem.01, kb.lifecycle.03 |
| 每个服务生成 SOP 覆盖率报告 | emg.sop-lib.06 | emg.sop-lib.01 |
| 通过症状、组件和告警 ID 使 SOP 数据库全文可搜索 | emg.sop-lib.07 | emg.sop-lib.03 |

#### emg.sop-auto — SOP自动化

> 从文档化流程逐步实现SOP自动化 → 一键执行 → 完全自主的故障恢复。

| 层级 | 标准 |
|---|---|
| L1 | SOP分类：自动触发 / 人工确认 / 手动操作。 |
| L2 | 值班界面中人工确认的SOP支持一键执行/中止；执行结果记录；覆盖率 ≥ 60% T0/T1告警。 |
| L3 | 匹配告警时自动触发的SOP无需人工干预执行；执行失败自动回滚；SOP性能分析；覆盖率 ≥ 90%。 |
| L4 | SOP缺口检测精度 ≥ 0.75，且与`aio.quality`评审者一致性 ≥ 0.80；AI执行优化使MTTR较L3基线降低 ≥ 20%；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有T0/T1告警类型。  
**衰减窗口**：90天。  
**适用范围**：`all`。 **默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `sop_classification_exists` | `human_confirm_sop_ui_exists AND execution_result_recorded AND coverage >= 0.60` | `auto_trigger_sop_operational AND auto_rollback_on_degradation AND performance_analytics_exists AND coverage >= 0.90` | `gap_detection_precision >= 0.75 AND aio_quality_agreement >= 0.80 AND mttr_reduction_pct_vs_l3 >= 20 AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 对SOP进行分类：自动触发 vs. 人工确认 vs. 手动操作 | emg.sop-auto.01 | emg.sop-lib.01 |
| 在匹配告警时无需人工操作执行自动触发SOP | emg.sop-auto.02 | emg.sop-auto.01, obs.alert-sop.04 |
| 在值班界面展示人工确认SOP，支持一键继续或中止 | emg.sop-auto.03 | emg.sop-auto.01 |
| 每次SOP执行记录执行结果 | emg.sop-auto.04 | emg.sop-auto.02, emg.sop-auto.03 |
| 若SOP操作导致进一步退化则执行自动回滚 | emg.sop-auto.05 | emg.sop-auto.04 |
| 跟踪SOP性能分析：成功率、中位执行时间、升级率 | emg.sop-auto.06 | emg.sop-auto.04 |
| 检测SOP缺口：复盘自动建议新SOP（当无匹配现有SOP时） | emg.sop-auto.07 | emg.sop-auto.04, inc.postmortem.05, kb.rag.04 |

---

### 层 7.2: SOP执行
 /think

#### emg.sop-exec — 执行跟踪与协调

> 跟踪和协调实时SOP执行。

| 级别 | 标准 |
|---|---|
| L1 | 基础SOP执行记录（时间戳/执行者/结果）。 |
| L2 | 实时执行状态对所有值班响应者可见；执行审计日志不可变；覆盖率 ≥ 60%。 |
| L3 | 并发SOP冲突检测；执行超时/失败自动升级；SOP执行事件纳入事件时间线；覆盖率 ≥ 90%。 |
| L4 | 自动复盘集成率 = 1.0；季度执行效率分析报告发布；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有SOP执行实例。  
**衰减窗口**: 180天。  
**适用范围**: `all`。 **默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `sop_execution_basic_records_exist` | `realtime_execution_status_visible AND audit_trail_immutable AND coverage >= 0.60` | `concurrent_conflict_detection AND auto_escalation_on_timeout AND sop_events_in_incident_timeline AND coverage >= 0.90` | `auto_postmortem_integration_rate = 1.0 AND quarterly_efficiency_analytics_published AND coverage >= 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 向所有值班响应者实时展示SOP执行状态 | emg.sop-exec.01 | emg.sop-auto.02 |
| 检测并发SOP冲突：防止两个冲突的SOP同时运行 | emg.sop-exec.02 | emg.sop-exec.01, emg.sop-lib.02 |
| 按SOP类型强制并发限制 | emg.sop-exec.03 | emg.sop-exec.02 |
| 保留包含时间戳、执行者和结果的执行审计轨迹 | emg.sop-exec.04 | emg.sop-auto.04 |
| SOP执行超时或失败时自动触发升级 | emg.sop-exec.05 | emg.sop-exec.01 |
| 将SOP执行事件发布到事件时间线 | emg.sop-exec.06 | emg.sop-exec.01 |
| 自动将SOP结果反馈到复盘工作流 | emg.sop-exec.07 | emg.sop-exec.04, inc.postmortem.03 |

# TIER 4 — 可靠性工程

源自运维。SLO 在运维层面通过观察真实流量进行定义。

---

## 领域 6: 可靠性工程 (`rel`)

### 层 6.1: SLO / SLI / SLA 管理

#### rel.slo — SLO定义与跟踪

> 针对面向用户的每个服务定义服务级别目标（SLO），包含错误预算跟踪、燃烧率告警和 SLO 门禁部署。v1.4 新增**自动化运行时 EBP 执行** —— 当 SLO 处于燃烧状态时，自动限流/降级/抛载（不仅限于变更时的冻结）。

| 级别 | 标准 |
|---|---|
| L1 | 识别关键用户旅程的SLI；SLO目标文档化；覆盖率 > 0% T0服务。 |
| L2 | 错误预算可查询；实时SLO仪表盘；SLO违约自动触发复盘；覆盖率 ≥ 60%且具有SLA的服务。 |
| L3 | 多窗口燃烧率告警；错误预算策略强制执行（耗尽时阻断发布）；季度SLO评审；SLO与业务结果绑定；覆盖率 ≥ 90%。 |
| L4 | 错误预算耗尽预测时间范围 ≥ 24 小时；SLO 业务对齐得分 ≥ 0.80（通过 `biz.outcome-trace` 验证）；**自动化运行时 EBP 主动执行**：当 SLO 燃烧时自动限流/降级/抛载；覆盖率 ≥ 0.99。 |

**覆盖率分母**：所有具有SLA承诺的服务（`reg.svc-tier`）。  
**衰减窗口**：90天。  
**适用范围**：`all`。 **默认关键性**：P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `sli_identified AND slo_targets_documented AND coverage > 0` | `error_budget_queryable AND slo_dashboard_exists AND postmortem_auto_triggered AND coverage >= 0.60` | `multiwindow_burn_rate_alerts AND error_budget_policy_enforced AND quarterly_slo_review_executed AND coverage >= 0.90` | `eb_exhaustion_prediction_horizon_hours >= 24 AND slo_business_alignment_score >= 0.80 AND runtime_ebp_enforcement_active AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 识别所有关键用户旅程的SLI | rel.slo.01 | — |
| 与产品和工程利益相关者协商SLO目标 | rel.slo.02 | rel.slo.01 |
| 在共享、版本化的仓库中存储SLO文档 | rel.slo.03 | rel.slo.02 |
| 构建可被工程和业务访问的实时SLO状态仪表盘 | rel.slo.04 | rel.slo.02 |
| 计算并跟踪每个SLO的错误预算 | rel.slo.05 | rel.slo.02 |
| 文档化并强制执行错误预算策略：错误预算耗尽时冻结功能 | rel.slo.06 | rel.slo.05 |
| 在SLO违约时自动触发复盘 | rel.slo.07 | rel.slo.05, inc.postmortem.01 |
| 与产品领导层进行季度SLO评审 | rel.slo.08 | rel.slo.04 |
| 将SLO与业务结果绑定，而不仅技术指标 | rel.slo.09 | rel.slo.02, biz.metric-map.02 |
| 启用多窗口燃烧率告警以提前预警错误预算消耗 | rel.slo.10 | rel.slo.05, obs.alert-def.03 |
| 通过SLO状态门禁CI/CD部署：当SLO处于风险时阻断 | rel.slo.11 | rel.slo.06, chg.cicd.05 |
| 运行自动化运行时 EBP：当 SLO 燃烧时自动限流/降级/抛载（v1.4 新增） | rel.slo.12 | rel.slo.10, rel.resilience.07 |

#### rel.sli-def — 质量指标定义

> 每种服务类型的规范SLI定义 —— 测量什么、如何测量，以及什么被视为“良好”表现。

| 层级 | 标准 |
|---|---|
| L1 | 核心指标定义文档（包含业务含义）。 |
| L2 | 数据源已识别并验证；计算规则已形式化；告警规则已定义。 |
| L3 | 在系统维度进行质量观测（而不仅是组件维度）；定义版本化；SLI覆盖率缺口自动检测。 |
| L4 | 自动SLI缺口检测召回率 ≥ 0.90；SLI质量评分与故障率相关性 ≥ 0.70（斯皮尔曼相关系数）；覆盖率 ≥ 0.99。 |

**覆盖率分母**：具有SLA承诺的所有服务的质量指标。
**衰减窗口**：180天。
**适用范围**：`all`。**默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `sli_definition_doc_with_business_meaning_exists` | `data_source_validated AND calculation_rules_formalized AND alert_rules_defined` | `system_dimension_sli_exists AND versioned_definitions AND auto_gap_detection_enabled` | `auto_gap_detection_recall >= 0.90 AND quality_score_incident_correlation >= 0.70 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 定义包含业务含义的核心指标名称文档 | rel.sli-def.01 | rel.slo.01 |
| 识别并验证每个指标的数据源 | rel.sli-def.02 | rel.sli-def.01 |
| 按指标形式化并评审计算规则 | rel.sli-def.03 | rel.sli-def.02 |
| 按指标定义异常和告警规则 | rel.sli-def.04 | rel.sli-def.03 |
| 在系统维度观测质量，而不仅是单个组件 | rel.sli-def.05 | rel.sli-def.03 |
| 版本化质量定义并像代码一样进行变更管理 | rel.sli-def.06 | rel.sli-def.03 |
| 当新服务缺乏定义指标时自动检测SLI覆盖率缺口 | rel.sli-def.07 | rel.sli-def.06 |

---

### 层 6.2：混沌工程与韧性测试
 /think

#### rel.chaos — 受控故障实验

> 受控混沌实验以验证韧性声明。v1.4 将 L4 从发现配额重新定义为通过混沌验证的应急计划覆盖范围——混沌演练响应，而不仅仅是暴露新的故障模式。

| 层级 | 标准 |
|---|---|
| L1 | 混沌实验计划和目录存在。 |
| L2 | 实验与事件响应集成；实验覆盖 5 种故障模式。 |
| L3 | 生产环境混沌实验具备影响面控制；季度 T0/T1 覆盖；发现结果影响 SLO/架构决策。 |
| L4 | 应急计划覆盖范围通过混沌验证 ≥ 0.90；季度 T0/T1 覆盖 = 1.0；实验引发事件率 < 0.02；发现结果转为待办事项率 ≥ 0.80。 |

**覆盖率分母**: 所有 T0/T1 服务，季度频率。  
**衰减窗口**: 90 天。  
**适用范围**: `selected`。**默认关键性**: P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `chaos_experiment_plan_exists AND experiment_catalogue_exists` | `experiment_types_cover_5_failure_modes AND auto_halt_on_slo_breach` | `production_chaos_executed AND blast_radius_controls_active AND quarterly_t0t1_coverage AND chaos_informs_slo_decisions` | `emergency_plan_chaos_validated_coverage >= 0.90 AND quarterly_t0t1_coverage = 1.0 AND chaos_induced_incident_rate < 0.02 AND findings_to_backlog_rate >= 0.80` |

| 技能项 | ID | 所需条件 |
|---|---|---|
| 建立受控的混沌实验计划 | rel.chaos.01 | — |
| 构建实验目录：CPU、内存、网络、磁盘、依赖项终止 | rel.chaos.02 | rel.chaos.01 |
| 在生产环境运行实验并定义影响面控制 | rel.chaos.03 | rel.chaos.02 |
| 将实验执行与事件响应集成：SLO 越界时自动暂停 | rel.chaos.04 | rel.chaos.03, inc.lifecycle.01 |
| 将混沌实验作为已修复故障模式的回归测试 | rel.chaos.05 | rel.chaos.04 |
| 至少季度性运行关键服务的混沌实验 | rel.chaos.06 | rel.chaos.03 |
| 通过混沌验证应急计划覆盖范围（v1.4 新增 — L4 重构） | rel.chaos.07 | rel.chaos.04, emg.sop-lib.01 |
| 跟踪混沌发现结果作为工程待办事项 | rel.chaos.08 | rel.chaos.07 |

#### rel.dr — 灾难恢复

> 灾难恢复姿态：RTO/RPO目标，测试故障转移，跨区域能力，BCP演练。

| 等级 | 标准 |
|---|---|
| L1 | 每个服务定义RTO/RPO；DR操作手册文档化；覆盖率 > 0% T0服务。 |
| L2 | 建立备份流程并定期验证；DR控制器平台管理切换；覆盖率 ≥ 60% T0/T1。 |
| L3 | 跨AZ/RZ故障转移测试；年度T0/T1灾难恢复测试；结果对比RTO/RPO；DR状态在SLO仪表盘中；覆盖率 = 100% T0/T1。 |
| L4 | DR测试RTO/RPO达成率 = 1.0（滚动12个月）；自动DR决策精度 ≥ 0.95（桌面推演集）；T0/T1覆盖率 = 1.0。 |

**覆盖率分母**：所有T0/T1服务。  
**衰减窗口**：365天。  
**适用范围**：`all`。 **默认关键性**：P0 (T0/T1), P1 (T2/T3)。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `rto_rpo_defined_per_service AND dr_runbook_exists AND coverage > 0` | `backup_restore_tested AND dr_controller_platform_operational AND coverage >= 0.60` | `cross_az_rz_failover_test_record_exists AND annual_dr_test_executed AND dr_test_meets_rto_rpo AND coverage = 1.0` | `dr_test_rto_rpo_meet_rate = 1.0 AND auto_dr_decision_precision >= 0.95 AND coverage = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 按服务层级定义RTO和RPO目标 | rel.dr.01 | rel.slo.02, reg.svc-tier.01 |
| 文档化并版本控制DR操作手册 | rel.dr.02 | rel.dr.01 |
| 建立备份流程并通过恢复测试验证 | rel.dr.03 | rel.dr.01 |
| 通过DR控制器平台管理DR切换 | rel.dr.04 | rel.dr.02 |
| 通过测试验证跨AZ和跨RZ故障转移 | rel.dr.05 | rel.dr.04 |
| 至少每年对所有T0/T1服务进行DR测试 | rel.dr.06 | rel.dr.05 |
| 将DR测试结果与RTO/RPO目标进行对比 | rel.dr.07 | rel.dr.06 |
| 在SLO仪表盘中展示DR状态 | rel.dr.08 | rel.dr.05, rel.slo.04 |

---

### 层 6.3: 韧性模式

#### rel.resilience — 服务韧性

> 服务层面的防御性模式：重试带退避、断路器、隔离舱、优雅降级、依赖隔离。

| 层级 | 标准 |
|---|---|
| L1 | 容错模式设计文档存在。 |
| L2 | 所有出站调用均配置超时；重试带退避+抖动；部署断路器；覆盖率 ≥ 60%。 |
| L3 | 隔离舱隔离；优雅降级路径测试通过；抛载配置完成；依赖健康状态展示在仪表盘；验收包含韧性检查；覆盖率 ≥ 90%。 |
| L4 | 自愈模式成功率 ≥ 0.80；容错模式覆盖率 ≥ 0.99；降级路径测试通过率 ≥ 0.95。 |

**覆盖率分母**: 所有存在跨服务依赖的生产服务。  
**衰减窗口**: 180 天。  
**适用范围**: `all`。 **默认关键性**: P0。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `resilience_pattern_design_doc_exists` | `timeout_configured AND retry_with_backoff AND circuit_breaker_deployed AND coverage >= 0.60` | `bulkhead_isolation AND graceful_degradation_tested AND load_shedding_configured AND dependency_health_in_dashboard AND coverage >= 0.90` | `self_healing_success_rate >= 0.80 AND resilience_coverage >= 0.99 AND degradation_path_test_pass_rate >= 0.95` |

| 技能 | ID | 需求 |
|---|---|---|
| 为所有出站调用配置超时；消除无限等待 | rel.resilience.01 | — |
| 实现带指数退避和抖动的重试 | rel.resilience.02 | rel.resilience.01 |
| 为所有关键下游依赖部署断路器 | rel.resilience.03 | rel.resilience.02 |
| 在入口处应用速率限制以防止过载 | rel.resilience.04 | — |
| 实施隔离舱隔离：保护关键工作负载免受非关键负载影响 | rel.resilience.05 | rel.resilience.03 |
| 定义、文档化并测试优雅降级路径 | rel.resilience.06 | rel.resilience.05 |
| 为过载场景配置抛载 | rel.resilience.07 | rel.resilience.04, rel.resilience.06 |
| 在服务仪表盘中展示依赖健康状态 | rel.resilience.08 | obs.topo.01, rel.resilience.03 |
| 在每个新服务的验收测试中验证韧性覆盖率 | rel.resilience.09 | rel.resilience.06, svc.accept-func.01 |

#### rel.vendor — 供应商 / SaaS 工具链风险  *(NEW v1.4 from G)*

> 对外部依赖失效的韧性：SaaS 可靠性、多供应商回退策略、第三方依赖态势。与 `sec.iam`（供应商安全）不同 —— `rel.vendor` 关注的是供应商 *可靠性* 以及外部依赖降级时的操作回退。

| 级别 | 标准 |
|---|---|
| L1 | 关键供应商清单完备（APM、CDN、DNS、认证、密钥、云服务）；每家供应商的故障操作手册。 |
| L2 | 跟踪供应商 SLA 并与实际可用性对比；每家供应商的影响面评估；覆盖率 ≥ 0.60 的关键供应商。 |
| L3 | 至少 2 个关键功能的多供应商回退；供应商降级自动检测；覆盖率 ≥ 0.90。 |
| L4 | 匹配回退路径的供应商故障 MTTR p95 ≤ 30 分钟；供应商 SLA 与实际差异 < 0.02；多供应商覆盖 T0 依赖供应商 = 1.0。 |

**覆盖率分母**：生产环境中的所有关键 SaaS / 供应商依赖。  
**衰减窗口**：180 天。  
**适用范围**：`all`。**默认关键性**：P1。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `critical_vendors_inventoried AND per_vendor_outage_runbook` | `vendor_sla_tracked AND blast_radius_assessment AND coverage >= 0.60` | `multi_vendor_fallback_for_2_critical AND vendor_degradation_auto_detection AND coverage >= 0.90` | `vendor_incident_mttr_p95_min <= 30 AND vendor_sla_actual_variance < 0.02 AND multi_vendor_coverage_t0 = 1.0` |

| 技能 | ID | 需要 |
|---|---|---|
| 建立关键 SaaS / 供应商依赖清单（APM、CDN、DNS、认证、密钥、云服务） | rel.vendor.01 | — |
| 编写每家供应商的故障操作手册 | rel.vendor.02 | rel.vendor.01 |
| 跟踪供应商 SLA 并与实际可用性对比 | rel.vendor.03 | rel.vendor.01 |
| 评估每家供应商的影响面（供应商宕机时哪些服务会降级） | rel.vendor.04 | rel.vendor.01, reg.asset-relations.03 |
| 实现至少 2 个关键功能的多供应商回退 | rel.vendor.05 | rel.vendor.04 |
| 自动检测供应商降级并路由至回退方案 | rel.vendor.06 | rel.vendor.05, obs.pipeline.04 |

# TIER 5 — 特殊模式

基础能力在特定运维窗口中的配置。

---

## 领域 10：事件运维与大促管理 (`evt`)

> 领域 `evt` 仅衡量 *事件时间配置与激活* 的基础域能力 —— 而非基础能力本身。每个 `evt.*` 技能项均明确要求基础能力前置条件。`evt` 评级受其基础前置条件约束。

### 层 10.1：事件准备

#### evt.readiness — 事件前就绪性验证

> 对基础领域能力进行事件时间就绪性检查：容量冗余、告警路由、灾难恢复态势、标准操作程序覆盖率。

| 层级 | 标准 |
|---|---|
| L1 | 就绪检查清单模板存在；手动审核流程；联系人列表维护。 |
| L2 | 系统化跟踪检查清单完成率；覆盖率 ≥ 0.60 的范围内服务；每个检查定义新鲜度窗口。 |
| L3 | 自动化就绪检查从基础领域平台获取实时状态；未完成项自动告警；就绪性门禁在阈值未达标时阻止事件启动；覆盖率 ≥ 0.90。 |
| L4 | 就绪性评分预测准确率 ≥ 0.85 对比事件后故障结果；冻结窗口内自动修复工单关闭率 ≥ 0.70；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有事件范围内的 T0/T1 服务。  
**衰减窗口**: 90 天。  
**适用范围**: `selected`。 **默认关键性**: P1。  
**基础前提条件（必须 ≥ L2 对 evt.readiness L2；≥ L3 对 evt.readiness L3+）**: `cap.forecast`, `rel.dr`, `rel.resilience`, `inc.oncall`。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `就绪检查清单模板存在 AND 联系人列表存在 AND 手动审核流程存在` | `系统化跟踪存在 AND 完成率指标存在 AND 检查新鲜度窗口定义 AND 覆盖率 ≥ 0.60` | `自动验证集成基础平台 AND 未完成项告警激活 AND 事件启动门禁激活 AND 覆盖率 ≥ 0.90` | `就绪性评分结果准确率 ≥ 0.85 AND 自动工单关闭率 ≥ 0.70 AND 覆盖率 ≥ 0.99` |

| 技能 | ID | 需要 |
|---|---|---|
| 定义涵盖容量/灾难恢复/值班/依赖关系的事件就绪检查清单模板 | evt.readiness.01 | reg.svc-tier.01 |
| 事件前容量验证门禁：检查 `cap.forecast` 输出与预计事件峰值对比 | evt.readiness.02 | evt.readiness.01, cap.forecast.05 |
| 事件前灾难恢复验证门禁：检查 `rel.dr` 跨可用区测试结果在新鲜度窗口内 | evt.readiness.03 | evt.readiness.01, rel.dr.05 |
| 事件前韧性验证门禁：确认 `rel.resilience` 模式在范围内服务激活 | evt.readiness.04 | evt.readiness.01, rel.resilience.06 |
| 通过自动修复工单创建实现就绪性评分自动化 | evt.readiness.05 | evt.readiness.02, evt.readiness.03, evt.readiness.04 |

---

### 层 10.2: 事件执行

#### evt.execution — 事件时间模式激活

> 事件时间模式激活：在事件窗口内将配置、升级阈值和值班姿态切换至提升状态，随后干净地回退。

| 等级 | 标准 |
|---|---|
| L1 | 事件模式配置文档齐全；手动激活操作手册存在。 |
| L2 | 事件模式配置文件存储在对应基础平台；协调激活操作手册已桌面推演测试。 |
| L3 | 跨所有基础平台一键式事件模式激活；激活过程记录并可审计；覆盖率 ≥ 0.90 的范围内服务。 |
| L4 | 所有基础平台激活 P95 ≤ 5 分钟；回退（事件结束）P95 ≤ 5 分钟；配置文件与实时状态间漂移 < 0.01；覆盖率 ≥ 0.99。 |

**覆盖率分母**: 所有事件范围内的 T0/T1 服务。  
**衰减窗口**: 180 天。  
**适用范围**: `selected`。 **默认关键性**: P1。  
**基础前提条件（必须 ≥ L2 用于 evt.execution L2；≥ L3 用于 evt.execution L3+）**: `chg.risk`, `obs.alert-def`, `obs.dash`, `inc.detect`, `rel.resilience`, `inc.lifecycle`, `inc.oncall`, `emg.sop-auto`。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `event_mode_config_docs_exist AND manual_activation_runbook_exists` | `event_mode_profiles_in_base_platforms AND coordinated_activation_runbook_tested` | `one_click_activation_exists AND activation_audit_log AND coverage >= 0.90` | `activation_p95_minutes <= 5 AND rollback_p95_minutes <= 5 AND profile_drift < 0.01 AND coverage >= 0.99` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 通过变更平台激活事件模式变更冻结配置文件 | evt.execution.01 | chg.risk.02 |
| 为事件窗口激活紧急变更绿色通道配置文件 | evt.execution.02 | evt.execution.01, chg.risk.07 |
| 将事件模式监控配置文件推送至可观测性平台 | evt.execution.03 | obs.alert-def.01 |
| 将事件模式合成探针密度推送至检测平台 | evt.execution.04 | inc.detect.02 |
| 切换服务仪表板至事件视图 | evt.execution.05 | obs.dash.01 |
| 启用一键式降级演练流程链 | evt.execution.06 | rel.resilience.06, emg.sop-auto.02 |
| 激活事件模式故障响应配置文件 | evt.execution.07 | inc.lifecycle.06, inc.oncall.01 |

---

### 层 10.3: 事件学习

#### evt.retro — 事件复盘与能力反馈

> 基于结构化反馈的事件复盘与基础领域能力迭代。

| 层级 | 标准 |
|---|---|
| L1 | 事件复盘模板；每次事件后执行复盘。 |
| L2 | 复盘覆盖四个维度；行动项追踪至完成。 |
| L3 | 复盘结论自动更新 SOP 库；能力缺口自动同步至 Hexagon Intent 状态；跨事件年度趋势分析执行。 |
| L4 | 跨事件模式召回率 ≥ 0.80（对比复盘审计）；能力缺口至 Intent 同步率 = 1.0；缺口至解决时间 P50 ≤ 1 个季度。 |

**覆盖率分母**: 所有事件活动（计数）。  
**衰减窗口**: 180 天。  
**适用范围**: `selected`。 **默认关键性**: P1。  
**基础前提条件（必须 ≥ L2）**: `inc.postmortem`, `emg.sop-lib`。

| L1 门禁 | L2 门禁 | L3 门禁 | L4 门禁 |
|---|---|---|---|
| `post_event_retro_template_exists AND retro_executed_after_event` | `four_dimension_retro_conducted AND action_items_tracked` | `sop_library_auto_updated_from_retro AND capability_gap_auto_propagated_to_hexagon AND cross_event_review_executed` | `cross_event_pattern_recall >= 0.80 AND gap_to_intent_propagation_rate = 1.0 AND gap_to_resolution_p50_quarters <= 1` |

| 技能 | ID | 依赖项 |
|---|---|---|
| 执行多维度事件复盘 | evt.retro.01 | inc.postmortem.01 |
| 通过事件专属操作手册自动更新 SOP 库 | evt.retro.02 | evt.retro.01, emg.sop-lib.05 |
| 通过责任人 + 预计完成时间同步能力缺口至 Hexagon Intent 状态 | evt.retro.03 | evt.retro.01 |
| 执行跨事件年度趋势分析 | evt.retro.04 | evt.retro.03, inc.postmortem.05 |

## 附录 A: 每个能力的所有权模型

每个能力均携带一个 v1.4 所有权记录，包含以下字段：

| 字段 | 目的 | 填充者 |
|---|---|---|
| `capability_owner` | 负责该能力 L 级评级的单一责任人 | SRE 负责人（预填充） |
| `platform_owner` | 负责底层平台的 PM / 平台团队 | 工程 PM |
| `evidence_owner` | 构建和维护证据谓词的负责人 | 能力负责人（自行填写） |
| `implementation_track` | `SRE` / `PM` / `Hybrid`（按技能项，非按能力） | 能力负责人（自行填写） |
| `rating_authority` | 批准评级变更的负责人 | Hexagon 审查员 / SRE 负责人 |

在 v1.4 时间线的 Q2 期间进行填充。标记为 NEW v1.4 的能力，默认将平台相关技能的 `implementation_track` 设为 PM，将流程技能的 `implementation_track` 设为 SRE。

## 附录 B: v1.3 → v1.4 迁移说明 (Hexagon 导入)

### 增加项 (纯新增)

- **领域 13–16 (`kb`, `biz`, `aio`, `tm`)** — 全新领域。技能项标记 `lifecycle_state=Intent`，`track=PM` 用于平台需求，`track=SRE` 用于流程。衰减窗口参见附录 C。
- **`sec.secrets` 能力** — 层 9.2 下新增 6 个技能项。`track=Hybrid`（vault 平台可能存在，轮换规范由 SRE 负责）。
- **`obs.pipeline` 能力** — 层 1.1 下新增 6 个技能项。`track=SRE`（遥测栈已存在）。
- **`obs.mesh` 能力** — 新增 5 个技能项，`applicability=selected` 用于支持 mesh 的平台。`track=SRE`。
- **`inc.customer` 能力** — 层 2.5 下新增 6 个技能项。`applicability=selected` 用于面向客户平台。`track=Hybrid`。
- **`rel.vendor` 能力** — 层 6.3 下新增 6 个技能项。`track=SRE`。
- **`prv.lifecycle.07`** — 新增 1 个技能项（资源浪费检测；B3 决策；替代 v1.2 `svc.bootstrap.04` 迁移待定）。
- **`prv.permissions.07–.08`** — 新增 2 个技能项（下游资源层执行，应急破窗流程）。
- **`reg.svc-owner.05–.06`** — 新增 2 个技能项（HR 信号，提交信号）。
- **六个框架级概念字段** — `applicability`（适用范围）、`target_level`（目标层级）、`target_date`（目标日期）、`progression_plan`（演进计划）、`criticality`（关键性）、`dependency_role`（依赖角色）、`business_outcome_link`（业务成果链接），以及五个所有权字段（附录 A）。仅添加 schema 内容。

### 别名 / 重命名（非破坏性）

- **严重性词汇表（待 RFC-2026-002）**：别名映射 `P0-services → T0`，`P1-services → T1`，`P0/P1-事件 → SEV0/SEV1` 等。在 RFC-2026-002 通过前，两种词汇表均为有效查询目标。
- **“容量” → “能力”** 术语用于评分单位。别名映射写入 `system_info.aliases` JSONB。`cap.*` 领域保留“容量”（运营资源概念）。
- **chg.risk.08, chg.risk.09, chg.config.09, chg.config.10** — 新增技能项；无现有技能项被替换。
- **inc.lifecycle.09** — 新增重大事件管理技能项。
- **inc.oncall.10** — 新增覆盖率公平性技能项。
- **rel.slo.12** — 新增自动化运行时错误预算技能项。
- **rel.chaos.07** — L4 重构；旧技能项文本被取代；别名保留用于历史评分。
- **cap.cost L4 门禁变更** — 持续利用率替代季度节省。现有 L4 评分标记 `needs_reverification_under_v1.4_l4_gates=true`。定时任务 worker 不应自动降级。

### L4 门禁更新（原地更新，非破坏性）

- 每个引用 AI 接受度的 L4 门禁现与 `aio.quality` 中的质量谓词配对。现有 L4 评分保留 `needs_quality_pairing=true` 标志，直至下一次重新验证周期。
- 新增评分依赖规则：能力不能高于任何硬性上游依赖所需的最低成熟度评分（例如：`obs.topo` L4 要求 `reg.deployment-map` ≥ L3）。

### 建议导入顺序

1. 运行 `framework.diff(v1.3, v1.4)` 并审查报告。
2. 应用术语重命名（`capacity` → `capability`）；落地别名映射。
3. 在应用 AI 质量配对前，先应用 `kb` 和 `aio`（AI 门禁基底）的新增项。
4. 应用 `biz`、`tm` 和新增能力（`sec.secrets`、`obs.pipeline`、`obs.mesh`、`inc.customer`、`rel.vendor`）。
5. 应用技能项新增（`prv.*`、`reg.svc-owner.*` 等）。
6. 应用 L4 门禁更新并标记 `needs_reverification`。
7. 应用 schema 新增（适用范围、目标、关键性、所有权）。
8. 应用严重性重命名（RFC-2026-002）——受限于 RFC 审批。
9. 运行定时任务 worker 重新验证证据门禁与新谓词定义。

## 附录 C：衰减窗口摘要

| 能力 | `decay_days` | 周期锚点 |
|---|---|---|
| **Tier 1 — 基础设施** | | |
| reg.svc-catalog | 90 | 服务迭代 |
| reg.svc-tier | 180 | 半年度 |
| reg.svc-owner | 90 | 团队迭代 |
| reg.deployment-map | 60 | 持续 |
| reg.alert-tax | 180 | 半年度 |
| reg.event-tax | 365 | 年度 |
| reg.component-tax | 365 | 年度 |
| reg.asset-relations | 180 | 半年度 |
| plt.idp | 180 | 半年度 |
| plt.cmdb | 90 | 漂移 |
| plt.req | 180 | 半年度 |
| prv.pipeline | 180 | 模板刷新 |
| prv.lifecycle | 180 | 工作流评审 |
| prv.portal | 90 | 持续 |
| prv.permissions | 90 | 季度权限审计 |
| kb.authoring | 180 | 半年度 |
| kb.lifecycle | 90 | 持续 |
| kb.search | 90 | 持续 |
| kb.graph | 180 | 半年度 |
| kb.health | 90 | 持续 |
| kb.rag | 60 | 嵌入式漂移 |
| biz.metric-map | 180 | 半年度 |
| biz.health-dash | 90 | 持续 |
| biz.incident-impact | 180 | 半年度 |
| biz.change-calendar | 180 | 半年度 |
| biz.outcome-trace | 90 | 季度 |
| aio.prompt | 90 | 模型/提示词周期 |
| aio.eval | 90 | 模型/提示词周期 |
| aio.drift | 90 | 模型漂移周期 |
| aio.fallback | 180 | 半年度 |
| aio.quality | 90 | 审计周期 |
| sec.iam | 90 | 季度访问评审 |
| sec.scan | 30 | CVE补丁SLA |
| sec.compliance | 365 | 年度审计 |
| sec.secrets | 90 | 旋转周期 |
| tm.staffing | 90 | 季度 |
| tm.competency | 180 | 半年度 |
| tm.cadence | 90 | 季度 |
| tm.project-mgmt | 180 | 半年度 |
| tm.collab | 180 | 半年度 |
| tm.training | 180 | 半年度 |
| tm.wellbeing | 90 | 季度 |
| **Tier 2 —  telemetry** | | |
| obs.golden | 90 | 服务漂移 |
| obs.infra | 90 | 基础设施漂移 |
| obs.pipeline | 90 | 持续 |
| obs.log-mgmt | 180 | 平台稳定 |
| obs.log-qual | 90 | （从v1.3的180收紧） |
| obs.trace | 90 | 服务漂移 |
| obs.topo | 90 | 依赖漂移 |
| obs.mesh | 90 | 服务漂移 |
| obs.alert-def | 90 | 季度告警噪音评审 |
| obs.alert-sop | 180 | SOP刷新 |
| obs.dash | 180 | 仪表板周期 |
| **Tier 3 — 运营** | | |
| svc.intake | 365 | 年度评审 |
| svc.requirements | 365 | 年度评审 |
| svc.cluster | 180 | 模板刷新 |
| svc.accept-func | 180 | 接受评审刷新 |
| svc.accept-mon | 180 | 接受评审刷新 |
| chg.cicd | 180 | 发布周期 |
| chg.deploy | 180 | 发布周期 |
| chg.risk | 180 | 发布周期 |
| chg.verify | 90 | 回滚演练周期 |
| chg.config | 90 | 漂移检测 |
| cap.registry | 365 | 年度评审 |
| cap.inspect | 90 | 持续 |
| cap.forecast | 90 | 峰值偏移 |
| cap.cost | 90 | 季度 |
| cap.budget | 90 | 季度 |
| inc.detect | 90 | 持续 |
| inc.lifecycle | 180 | 流程评审 |
| inc.comms | 90 | 持续 |
| inc.oncall | 90 | 轮值迭代 |
| inc.rca | 180 | 工具周期 |
| inc.postmortem | 90 | 季度评审 |
| inc.customer | 180 | 半年度 |
| emg.sop-lib | 90 | 事件后评审 |
| emg.sop-auto | 90 | 事件后评审 |
| emg.sop-exec | 180 | 半年度 |
| **Tier 4 — 可靠性** | | |
| rel.slo | 90 | 季度评审 |
| rel.sli-def | 180 | 半年度 |
| rel.chaos | 90 | 季度 |
| rel.dr | 365 | 年度DR演练 |
| rel.resilience | 180 | 半年度 |
| rel.vendor | 180 | 半年度 |
| **Tier 5 — 特殊** | | |
| evt.readiness | 90 | 每个重大事件 |
| evt.execution | 180 | 配置工件 |
| evt.retro | 180 | 每个事件周期 |

## 附录 D：工作空间分层指南

根据新的 `applicability` 字段，不是每个工作空间都会对每个能力进行评级。五个 SRE 平台的默认分层规则如下：

| 能力类别 | 容器 | 流量 | 网络 | 存储 | Shared-SRE |
|---|---|---|---|---|---|
| reg.* (注册表) | ✓ 全部 | ✓ 全部 | ✓ 全部 | ✓ 全部 | ✓ 全部 |
| plt.idp | ✓ | ✓ | — | — | ✓ |
| plt.cmdb | ✓ | ✓ | ✓ | ✓ | ✓ |
| plt.req | ✓ | ✓ | ✓ | ✓ | ✓ |
| prv.* | ✓ | ✓ | ✓ | ✓ | — |
| kb.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| biz.metric-map / incident-impact / change-calendar / outcome-trace | ✓ | ✓ | ✓ | ✓ | ✓ |
| biz.health-dash | —（仅组织） | — | — | — | ✓（组织所有者） |
| aio.* | ✓ 若启用 AIOps 平台 | ✓ 若启用 AIO, 平台 | — | — | ✓ |
| sec.*（含密钥） | ✓ | ✓ | ✓ | ✓ | ✓ |
| tm.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| obs.*（含流水线） | ✓ | ✓ | ✓ | ✓ | ✓ |
| obs.mesh | ✓ 若启用服务网格 | ✓ 若启用服务网格 | — | — | ✓ |
| svc.*（接入 / 要求 / 集群） | ✓ | ✓ | ✓ | ✓ | — |
| svc.accept-* | ✓ | ✓ | ✓ | ✓ | ✓ |
| chg.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| cap.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| inc.*（不含客户） | ✓ | ✓ | ✓ | ✓ | ✓ |
| inc.customer | —（B2B 内部） | ✓（面向客户） | — | ✓（存储 SLA 承担方） | — |
| emg.* | ✓ | ✓ | ✓ | ✓ | ✓ |
| rel.slo / rel.sli-def / rel.resilience / rel.dr / rel.vendor | ✓ | ✓ | ✓ | ✓ | ✓ |
| rel.chaos | ✓ 若启用混沌工程 | ✓ 若启用混沌工程 | — | ✓ 若启用混沌工程 | ✓ |
| evt.* | — | ✓（商业事件） | — | — | ✓ |

各工作空间能力数量估算：
- **容器**：87 个能力中的约 78 个
- **流量**：87 个能力中的约 83 个
- **网络**：87 个能力中的约 72 个
- **存储**：87 个能力中的约 76 个
- **Shared-SRE**：87 个能力中的约 80 个（不含服务上架流程）

工作空间在评级设置时填写各能力的 `applicability` 字段；此表为目录默认值。工作空间所有者可基于文档化理由进行覆盖。

## 版本记录

- **v1.4 (2026-05-15)** — 活动设计阶段。详见顶部的“v1.4 新增内容”。亮点：新增4个领域（`kb`、`biz`、`aio`、`tm`），现有领域中新增5项能力，术语重命名，严重性词汇拆分（待RFC-2026-002），新增3个框架级schema字段（适用范围、目标、关键性），按能力归属的管理模式，权限矩阵，通用的评分依赖规则，分母置信状态，AI接受度 ↔ 质量配对，基于层级的展示重新排序，L4指标重构，自动化运行时EBP，L1–L4梯度向前重构。**+12层, +28能力, +156技能。**
- **v1.3 (2026-05-14)** — 新增领域12 `prv`（资源分配 + 操作门户 + 权限管理），领域4 `svc` 重构，新增`inc.comms` + `reg.deployment-map`，层11.2重命名，能力目的说明，`obs.topo` L4强化。**+1个领域, +5个容量, +41个技能。**
- **v1.2 (2026-05-06)** — 新增领域11 `reg`，领域10 `evt` 重构（6 → 3个容量），D1–D9恢复层标题，L4 门禁可量化，L4覆盖率放宽至0.99（除合规相关），新增衰减窗口，英文权威，证据谓词外部化。
- **v1.0 确认版 (2026-04-23)** — 初始确认目录：10个领域，49个容量，321个技能。
