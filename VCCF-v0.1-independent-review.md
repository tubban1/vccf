# VCCF v0.1 — Independent Methodological Review
## VCCF v0.1 独立方法论审查报告

**Reviewed document:** `VCCF-v0.1-working-draft.md` (0.1.0-working-draft, 2026-12-14)
**Protocol followed:** `VCCF-Claude-independent-review.md`
**Reviewer:** Claude (AI reviewer; Anthropic model). Not a human expert panel; see §10 for what this review cannot establish.
**Date:** 2026-12-14
**Deliverables:** this report; `VCCF-v0.2-proposed.md` (revised specification, English canonical); `vccf-capability-mapping.yaml` (all 48 v0.1 IDs mapped; coverage machine-checked)
**Scope constraints honoured:** original inputs unmodified; no product code read or changed; no deployment, PR, remote repository or merge; no benchmark or product test was run. No empirical result is claimed anywhere in this review.

> 语言说明：按审查协议，本报告正文用中文，稳定术语、ID 与字段用英文。修订规范 v0.2 以英文为准、各节附中文摘要。

---

## 1. Executive verdict / 总体结论

**Verdict: MAJOR REVISION（重大修改）.**

VCCF 作为一个**独立于产品的研究项目是合理的**，但 v0.1 尚不构成一个可验证的研究框架。它目前是一份认真、自我克制、风险意识较强的工程分类草案：草案本身已经承认阈值、权重、规模均为假设，并区分了 availability / execution / quality / outcome 四类证据，这些都值得保留。问题在于：分类单元、汇总方式、因果设计和独立性机制四个核心部分各有一个会使结论无效的缺陷。

**最重要的五个问题：**

1. **构念混杂（P0-01）。** 48 项中至少 8 项不是“系统能力”：它们是机制（C3.1、C3.2）、作品属性（C4.6、C8.1）、受众结果（C6.6）、非功能约束（C5.4、C5.6）或泛化轴（C8.5）；另有 3 项部分如此（C3.3、C6.4、C7.1）。同一构念因此在能力表与作品量表中被重复计分（例：C4.6“精细工艺”与量表“工艺细节 10%”；C8.1 与“全局艺术指导 15%”）。
2. **虚假量化（P0-02）。** 量表的 20/20/15/15/10/10/10 权重没有来源，把有序等级加权平均再线性换算到百分制（25×(均分−1)），等于把序数当成等距量表，并把“认知适切”混入一个被事实上当作审美分使用的总分。
3. **组合实验不可识别（P0-03）。** 四个“模块”的开关会同时改变提示长度、预算和管线结构，部分组合结构上不可执行；2⁴ 设计在 12 任务 × 3 重复下几乎无法估计真正关心的交互效应。
4. **模型与系统的能力归属不可识别（P0-04）。** RQ5 是项目最有价值的问题，但对照组只在“同一模型”下设计，跨模型重复仅为附带建议；没有“外部系统增益随宿主模型变强而消失”的检验，无法反驳“增益其实来自模型或额外预算”。
5. **独立性与自我认证（P0-05、P0-06）。** 草案允许规范编辑与产品开发为同一人，保留集托管、最终评分未指定独立人员；研究树目前是产品仓库的一个分支。同时 v0.1 没有任何可证伪假设，对 Design2Code、Interaction2Code、VisEval、VGBench、VisJudge-Bench、UI-Bench、WebDev Arena 等已有基准的重叠未作分析，独立研究价值尚未被证明。

**独立项目判断：** 应独立，但独立研究价值是**有条件的**：只有当 VCCF 收窄到“解释性视觉作品”（Explanatory Visual Artifacts, EVA），并把贡献定位于 (a) 解释正确性 × 审美质量 × 受众结果的分离测量，(b) 外部系统相对宿主模型的归因，(c) 基于真实渲染的观察-修复闭环这三点时，才不是对既有基准的重新命名。v0.2 以可证伪假设 H1–H6 表达这三点（见 v0.2 §1.3）。若先导研究显示 H1 与 H2 均不成立，建议把 VCCF 降级为既有基准的组合使用指南，而不是独立能力框架。

---

## 2. Issue register / 问题登记表

P0 = 阻碍研究有效性、可复现性、安全或项目独立性；P1 = 显著影响质量；P2 = 改进项。

### P0

| ID | 章节/对象 | 问题 | 证据 | 影响 | 修订 | 验收条件 |
|---|---|---|---|---|---|---|
| P0-01 | §4 全部；§7 | 能力清单混合了能力、机制、作品属性、受众结果、非功能约束与泛化轴，并在量表中重复计分 | C4.6 “精细视觉工艺”与 §7 “工艺细节”同一构念；C8.1 与 §7 “全局艺术指导”同一构念；C6.6 指标“无提示发现率、迁移任务表现”与 §7.2 受众结果同一测量；C5.4/C5.6 无独立内容，只是测试条件；C8.5 迁移是所有能力的再测而非一项能力；C3.1/C3.2 测的是库熟练度 | 任何能力画像或汇总都无法解释；同一缺陷被扣两次；依赖多的系统被系统性高估 | 采用七层测量模型（v0.2 §3）；48 项逐项归类（mapping.yaml `construct_class`） | 注册表每个条目有唯一 `construct_class`；不存在跨层汇总；同一构念在全部报告中只出现在一处 |
| P0-02 | §7 | 固定权重与序数→百分制换算属虚假量化；“认知适切”被并入实质上的审美总分 | 权重无任何推导来源；25×(加权均分−1) 假定等距；§7 同时说“不得称为纯审美分”，但仍提供了可被这样使用的单一数字 | 发布的分数会被当作精确的审美测量；跨作品比较的差异可能完全来自权重选择 | 取消加权总分与百分制；审美主终点改为同题盲评成对偏好（Bradley–Terry 混合模型）；维度以有序分布报告；权重只能由外部效标在保留数据上推导（v0.2 §7.2） | 规范中不存在单一综合分；每个阈值带 `pilot-derived / external-standard / expert-consensus / provisional` 来源标签；`provisional` 阈值不得用于公开结论 |
| P0-03 | §9 | 2⁴ 模块析因不可操作、存在预算混杂与结构性零格 | 草案自述“能力域本身不是可直接开关的因子”“模块关闭若导致任务无法执行……单独记录”，但仍以 16 配置为主设计；关闭 A（艺术指导）同时减少提示长度与推理步数；D（审查修复）无渲染器时不可执行 | 主效应与交互效应混杂预算与结构；结论无法区分“结构增益”与“多算了几次” | 拆为三项研究：归因（研究一）、带操作核查的机制消融（研究二，区分“释放预算不用”与“释放预算用于重生成”）、预测效度（研究三）；不可行组合作为依赖发现单报（v0.2 §9） | 每个因子有可从日志验证的操作核查；闭环机制至少有一个同预算重生成对照；预注册模板填写完整 |
| P0-04 | §0 RQ5；§10 | 外部系统相对宿主模型的增益不可识别 | 对照 B–E 只在“同模型”下定义；跨模型为“另做”；无模型 × 系统交互假设；C2 的引出式探针（要求输出中间设计）在黑盒系统上不存在，却与黑盒测试并列 | 无法反驳“产品增益来自模型或预算”；跨系统比较不公平 | 研究一：≥3 个宿主模型、≥2 家厂商、预算匹配臂与默认预算臂分开；把模型 × 臂交互作为归因检验；列出会推翻产品价值的结果（v0.2 §9.2）；测试方式区分 B / X（引出式） / K / E2E / HS，X 结果不与 B 合并 | 预注册中写明主对比与“推翻条件”；每个能力结果带 `test_mode` |
| P0-05 | §1.1、§1.2 治理、§8.5；仓库现状 | 独立性与自我认证缺乏可执行机制 | “规范编辑与产品开发角色可由同一人承担”；保留集托管人未指定；模型评审可“筛查”但无自我偏好检验（同族模型评审偏好自身生成已有同行评审证据：Panickssery et al., 2024）；研究树位于产品仓库分支 `research/vccf-separation` | 任何正面结果都可被合理质疑为自我认证；保留集可能被调优使用 | 角色分离表；保留集托管人不得担任任何被测系统的开发角色；独立人员到位前所有报告首页标注“由开发方评估，非独立”；模型评审不得与被测系统宿主模型同族，须报告与人类一致性（v0.2 §11、§12） | 指定托管人与评估负责人姓名及利益冲突声明；保留集以哈希承诺发布；报告模板含独立性声明字段 |
| P0-06 | §0、§13 末条 | 无可证伪假设，研究贡献未与既有工作区分 | RQ1–RQ6 均为开放问题，没有任何结果能证明框架错误；未讨论 Design2Code 之外的近邻基准（见 §3.3） | 框架可以无限修补而永不被否证；可能重复已有基准 | 收窄范围为 EVA；提出 H1–H6 及各自反证条件；对每个能力族标出可复用/对齐的已有基准 | v0.2 §1.3 假设表被采纳；每个 F 层能力有“复用/对齐/新建”说明 |

### P1

| ID | 章节/对象 | 问题 | 证据 | 影响 | 修订 | 验收条件 |
|---|---|---|---|---|---|---|
| P1-01 | §2 | “高级感”定义循环 | 定义为“在同类专业作品中体现艺术指导、原创表达和工艺水准的感知质量”，以专业作品定义专业质量 | 无法操作化，评审标准漂移 | 操作化为：通过硬门槛前提下，盲评专家相对同题参照作品的偏好概率，参照分布须声明（v0.2 §2） | 每个 T4 报告声明参照分布 |
| P1-02 | §4 C5.1、C5.5/C6.5、C4.1/C5.2、C2.2、C7.3；§6 T4 | 与既有基准的重叠未分析 | Design2Code（484 页面截图到代码）、Interaction2Code（交互网页，ASE 2025）、Sketch2Code、VGBench/StarVector（SVG 生成）、Plot2Code/ChartMimic（图表到代码）、VisEval（自然语言到可视化）、VisJudge-Bench（MLLM 可视化审美判断，预印本）、UI-Bench（专家成对比较，预印本）、WebDev Arena（公开成对偏好排行） | 重复建设；结果无法与文献比较 | 每个实现类能力标注对齐的既有指标；VCCF 只在既有基准未覆盖处（解释正确性门槛、状态空间穷举、归因、闭环修复）新建 | 文献矩阵中每个能力族至少一条“已有基准对照” |
| P1-03 | §3 | 文献推导越界与缺项 | Leder et al. (2004) 是人类审美加工模型，草案用它支持 C1/C7 的软件分层（草案自己也加了保留，但 §4 结构仍依此划分）；VisAWI 针对网站，未验证于解释性动画；Ngo 指标的 14 项仅在摘要层面确认，且非审美效度标准；缺少编码有效性（Cleveland & McGill 1984）、任务类型学（Brehmer & Munzner 2013）、认知负荷与多媒体学习（Sweller 1998/2019；Mayer 2009）、装饰效应（Bateman 2010；Haroz 2015；Hullman 2011）、效度理论（Messick 1995）、信度（Koo & Li 2016；Hayes & Krippendorff 2007）、模型评审偏差与污染（Zheng 2023；Panickssery 2024；Sainz 2023） | 能力划分缺乏证据；隐含“越简洁越好”偏见（与 Bateman 2010 的结果冲突） | 见 §3 文献矩阵；人类加工模型只作为假设来源，不作为模块必要性证据 | 文献矩阵采用；无 UNVERIFIED 条目被用作规范依据 |
| P1-04 | §4 | 真实缺项 | 无生成性排版设计（只有 C1.4 感知、C3.4 字体供给）；无配色系统设计（只有 C1.3 识别）；无受众建模（仅作为 C2.3 指标）；无需求歧义处理；硬门槛“误导性编码”无对应检测能力；资源来源要求无对应能力；无自我评估校准；无“克制/删减”；无障碍只作门槛 | 关键失败无法诊断；评审易偏好复杂度 | 新增 CAP-U3、U4、D5、D6、P6、P9、S5、NFR-3，INT-4 纳入克制 | mapping.yaml `new_items_rationale` 被采纳或逐条驳回 |
| P1-05 | §6、§8 | 规模与评审人数未推导 | 650、54、480=48×10、“两名评审”均为整数设定；草案承认非统计推导 | 先导可能无法估计评审方差（2 人无法分离评审者方差与交互） | 先导全交叉设计 → 概化研究估计方差分量 → D-study 按精度目标确定用例、重复与评审数；先导每项 ≥3 名评审（v0.2 §6.6、§8.1） | G/D-study 报告与代码在确认性运行前发布 |
| P1-06 | §4、§6.1 | “原子”测试多数并非原子 | C2.4 构图规划须经实现才能评，规划质量与 SUT 实现能力混杂；C1/C7 感知依赖是否能获取渲染（C7.1 工具可用性）；C1.3 对比度可由取色工具精确求得 | 失败无法归因 | 探针由外部提供前置条件（固定上游输入、固定第三方实现者）；声明工具权限；引出式结果单列 | 每个用例记录 `prerequisites_supplied` 与 `tool_permissions` |
| P1-07 | §6、§1.2 | 保留集与污染防御仅有名称 | 仅列出 `holdout-policy.md`；草案公开样例（松果、灯船、版画、航线）可能进入调优 | 泛化结论不可信 | dev/test/holdout 三分；密封、轮换、哈希承诺；晚于模型知识截止的时间保留集；金丝雀串与污染探针；提交方须附调优日志（v0.2 §6.2） | 首个基准版本发布保留集哈希；公开样例标注 dev |
| P1-08 | §6 T4、§10 | 专业对标不可比 | 精选作品（Data Sketches、The Pudding、CodePen、Awwwards）存在选择偏差、投入差异、版权限制；同题人类作品如何委托未操作化 | “接近精选水平”类结论无意义 | 仅同题委托作品进入定量比较，记录时间、工具与报酬；精选作品只用于评审校准 | T4 每题有委托记录 |
| P1-09 | 仓库与站点现状 | 研究树与产品未真正分离 | 当前为产品仓库分支；VCCF-SEPARATION.md 计划研究站点 `vccf.world2.co` 与产品同域；许可证未定 | 外界难以认定独立；分支可能被产品历史影响 | 迁移完成前在 README 与报告标注“staging”；独立仓库只含规范/基准/runner；许可证由权利审核确定 | 独立仓库建立且不含产品代码；README 状态与实际一致 |
| P1-10 | §5 | 技术资源表与 L0–L4 成熟度隐含奖励依赖 | 表列 D3、GSAP、Three.js 等；“不因包数量增加而加分”与 L0–L4 库级成熟度并存 | 违背技术中立；引导为提高等级而加依赖 | 技术表移入非规范附录；L0–L4 只在机制层（MECH-2）报告；能力测试接受任何能通过 oracle 的实现（v0.2 §3 规则 2） | 能力结果与库无关；同 oracle 下原生实现与库实现同分 |
| P1-11 | §7.1 | 硬门槛混合 oracle 型与判断型而无裁决程序 | “误导性视觉编码”“关键内容不可读”需要判断 | 门槛判定不可复现 | 每个门槛标注类型；判断型须两名独立评审 + 第三人仲裁并存档理由（v0.2 §7.1） | 门槛判定的评审间一致性被报告 |
| P1-12 | §7、§8 | 未控制复杂度偏好与跨文化差异 | 草案开放问题已提及但无机制；审美偏好存在系统个体与文化差异（Palmer et al., 2013） | 复杂、华丽作品被系统性高估；单一文化评审组的结论被普遍化 | 复杂度匹配配对估计偏差（H5）；≥2 个语言/文化评审子组，先检验测量等价再合并 | 报告复杂度偏差估计与分组一致性 |
| P1-13 | C6.6、C6.4、C3.3 | 用受众结果认证系统能力 | “无提示发现率”“用户理解”依赖受众样本 | 同一系统在不同受众上得到不同“能力” | 能力（D8 可探索设计）与结果（OUT-DISCOVERY）分开，结果在固定实现与固定受众分层下测量 | 报告中结果指标不出现在能力条目下 |

### P2

| ID | 对象 | 问题 | 修订 | 验收条件 |
|---|---|---|---|---|
| P2-01 | §4 结构 | 8 × 6 完全对称，提示按模板而非按构念设计 | 按证据决定条目数，v0.2 为 6 域 38 项 + 5 综合项，不对称 | 新增或合并条目须附理由 |
| P2-02 | 全文 | 正文中文、拟以英文为规范语言 | v0.2 英文为准、中文摘要 | 双语不一致时英文优先的条款写入规范 |
| P2-03 | §11 证据格式 | 缺少 artifact 内容哈希、oracle 版本、基准哈希、评审版本字段 | v0.2 §12.3 三套版本号；runner 记录内容寻址引用 | JSON Schema 发布并能校验样例 |
| P2-04 | §7.2 | 儿童测试伦理与数据保留期未具体化 | v0.2 §8.3 | 伦理程序文档存在 |
| P2-05 | §12 | 80%/30%/80% 远期目标虽有免责声明仍出现在规范中，易被引用 | 从规范删除，移入产品路线图 | 规范中无产品目标数字 |
| P2-06 | §10 | 3Blue1Brown 等参照的许可问题 | 仅链接，不复制；校准用材料记录授权 | 校准材料清单含授权状态 |
| P2-07 | §6.2 | 公开样例写得很具体，适合作为 dev，但缺少对应 oracle | 将 5 个样例改写为 v0.2 §5.1 契约格式并附 oracle | 5 个 dev 用例通过 schema 校验 |

---

## 3. Literature audit / 文献审计

### 3.1 核验方法与访问记录

- 核验由本审查发起的检索代理执行（2026-12-14），以出版方 DOI 注册元数据（Crossref API）、ACL Anthology、arXiv、作者页面、W3C 与 NIST 官方页面为准。
- “全文核对”只在确实读取论文正文时标注；其余为元数据/摘要级核验。**本审查者本人未逐篇阅读全文**；凡结论依赖全文细节而仅有摘要核验者，在“不支持的主张”栏注明。
- 没有发现编造的文献。发现需修正的题录 4 处（R08、R13、R14、R15）。

### 3.2 R01–R15 文献矩阵

| Ref | 核验状态 | 证据支持的主张 | 不支持的主张 | 修订建议 | 来源 |
|---|---|---|---|---|---|
| R01 Lavie & Tractinsky 2004, IJHCS 60(3):269–298 | 元数据核验 | 网站感知美学可分“经典”与“表现性”两维 | 两维结构可直接迁移到解释性动画/交互作品；任何权重 | 作为“秩序与创意分开报告”的动机，不作为量表结构依据 | doi.org/10.1016/j.ijhcs.2003.09.002 |
| R02 Moshagen & Thielsch 2010, IJHCS 68(10):689–709 | **全文核验**（作者稿） | VisAWI 四个相关维度 Simplicity、Diversity、Colorfulness、Craftsmanship；18 题；7 项研究验证 | 对解释性动画或交互作品有效；可不经重新验证改编 | 草案“色彩”应写作 Colorfulness；任何改编须重新做结构与效度验证 | doi.org/10.1016/j.ijhcs.2010.05.006 |
| R03 Leder et al. 2004, Br J Psychol 95(4):489–508 | 元数据核验 | 人类审美加工包含感知、分类、理解、评价等阶段 | 软件系统必须设置对应的感知模块与评价模块；C1/C7 的划分 | 仅作假设来源；C1/C7 划分改由结构效度数据决定 | doi.org/10.1348/0007126042369811 |
| R04 Munzner 2009, TVCG 15(6):921–928 | 元数据核验 | 领域/抽象/编码与交互/算法四层，上游错误向下传播，各层有不同验证方法 | 层与软件能力一一对应 | 支持 v0.2 将内容抽象与任务抽象分开（U1/U2）及“前置条件外部供给”的探针设计 | doi.org/10.1109/TVCG.2009.111 |
| R05 Heer & Bostock 2010, CHI, 203–212 | 元数据核验 | 众包可复现经典图形感知实验 | 测量艺术水准；众包可替代专家审美评审 | 用于 D1 的受众实验方法；与 Cleveland & McGill 1984 一并引用 | doi.org/10.1145/1753326.1753357 |
| R06 Ngo, Teo & Byrne 2003, Inf. Sci. 152:25–46 | 摘要级核验；“14 项指标”仅在摘要与二手资料中确认 | 可计算的界面形式美学指标 | 这些指标是审美效度标准；适用于解释性图形 | 只作诊断性协变量；后续计算美学可补充 Reinecke 2013、Miniukovich & De Angeli 2015 | doi.org/10.1016/S0020-0255(02)00404-8 |
| R07 Segel & Heer 2010, TVCG 16(6):1139–1148 | 元数据核验 | 叙事可视化的设计空间：作者驱动与读者驱动 | 叙事质量的度量方法 | 支持 D7 的构念；度量须另建 | doi.org/10.1109/TVCG.2010.179 |
| R08 Borkin et al. 2016, TVCG 22(1):519–528 | **需修正题录**；元数据核验 | 标题与文字等视觉元素与识别、回忆相关 | 所有插图都有益；记忆性等于理解 | DOI 改为 10.1109/TVCG.2015.2467732（VIS 2015 论文，2016 年 1 月刊） | doi.org/10.1109/TVCG.2015.2467732 |
| R09 Tversky, Morrison & Betrancourt 2002, IJHCS 57(4):247–262 | **全文核验** | 提出一致性与可理解性原则；许多“动画更优”的研究在信息量、交互或程序上不等价 | 动画普遍有益；动效越多越好 | 支持 D9 的重定义与“动画与静态须信息等价”的对照要求 | doi.org/10.1006/ijhc.2002.1017 |
| R10 Satyanarayan et al. 2017, TVCG 23(1):341–350 | 元数据核验 | 声明式交互图形语法 | 应采用某一语法或库 | 仅作为 R3/R4 可组合表达的参考，不进入规范要求 | doi.org/10.1109/TVCG.2016.2599030 |
| R11 Si et al. 2025, NAACL 2025, 3956–3974 | 摘要级核验 | 484 个真实网页的截图到代码评测 | 自主设计质量；创造力 | 作为 CAP-R1 的对齐基准；注意真实网页的污染风险 | aclanthology.org/2025.naacl-long.199 ；doi.org/10.18653/v1/2025.naacl-long.199 |
| R12 Amabile 1982, JPSP 43(5):997–1013 | 元数据核验 | 领域内专家独立相对评定的共识评估 | 非专家可替代专家（另见 Kaufman et al. 2008 的反证） | 用于 ATT-ORIGINALITY 与 P8 | doi.org/10.1037/0022-3514.43.5.997 |
| R13 UI-Bench (Jung, Garcinuno & Mateega, 2025), arXiv:2508.20410 | **需修正**；全文核验（v3） | 194 名专家盲评强制二选一，TrueSkill 评分，10 个工具、30 个提示、4,075 次比较 | 已同行评审；已成为行业标准 | 标注为预印本；补作者；文中另出现 8,150 “comparisons” 与 4,075 不一致，引用时用比较次数并注明 | arxiv.org/abs/2508.20410 |
| R14 W3C WCAG 2.2 | **需修正**（版本日期） | 可访问性成功准则 | 所有准则对所有作品类型适用 | 注明所用版本：首次推荐标准 2023-10-05，当前日期版本 2024-12-12；在 NFR-3 中声明适用子集 | w3.org/TR/WCAG22/ |
| R15 NIST/SEMATECH e-Handbook §5.3 | 页面核验 | 实验设计选择与全/部分析因 | 析因设计适用于不可独立操作的因子 | 全析因引用 §5.3.3.3；手册 DOI 未核验，暂不引用 DOI | itl.nist.gov/div898/handbook/pri/section3/pri3.htm |

### 3.3 补充文献及纳入理由

纳入标准：(1) 同行评审论文或官方标准优先，预印本明确标注；(2) 直接支撑 v0.2 的某项设计决策或构成近邻基准；(3) 已核验存在与题录。

| 主题 | 文献 | 状态 | 对 VCCF 的作用 |
|---|---|---|---|
| 编码有效性 | Cleveland & McGill (1984), JASA 79(387):531–554, doi:10.1080/01621459.1984.10478080 | 元数据 | D1 的外部有效性排序依据 |
| 任务类型学 | Brehmer & Munzner (2013), TVCG 19(12):2376–2385, doi:10.1109/TVCG.2013.124 | 元数据 | U2 任务抽象的标注词汇 |
| 认知负荷 | Sweller, van Merriënboer & Paas (1998), Educ Psychol Rev 10(3):251–296; (2019) 31(2):261–292 | 元数据 | 外在负荷解释装饰性复杂度可能损害理解 |
| 多媒体学习 | Mayer (2009), *Multimedia Learning* (2nd ed.), CUP, doi:10.1017/CBO9780511811678 | 元数据 | 一致性、信号等原则作为可检验设计准则 |
| 装饰效应 | Bateman et al. (2010), CHI, doi:10.1145/1753326.1753716 | 元数据 | 装饰性图表未降低理解准确率且改善长期回忆：**不得把极简自动视为更好**；这是对“克制”条款的反向约束 |
| 象形图 | Haroz, Kosara & Franconeri (2015), CHI, doi:10.1145/2702123.2702275 | 元数据 | 信息性象形图有益、纯装饰干扰：区分“有语义的插图”与装饰 |
| 有益困难 | Hullman, Adar & Shah (2011), TVCG 17(12), doi:10.1109/TVCG.2011.175 | 元数据 | 易读性不是唯一质量轴 |
| 审美偏好综述 | Palmer, Schloss & Sammartino (2013), Annu Rev Psychol 64:77–107 | 元数据 | 偏好存在系统规律与个体差异，支持评审分层 |
| 计算美学 | Reinecke et al. (2013), CHI, doi:10.1145/2470654.2481281；Miniukovich & De Angeli (2015), CHI, doi:10.1145/2702123.2702575 | 元数据 | 复杂度、色彩度等可作自动协变量（非效度标准） |
| 视觉重要性 | Bylinskii et al. (2017), UIST, doi:10.1145/3126594.3126653 | 元数据 | P2 层级感知的人类注意参照 |
| 创造力评审 | Kaufman, Baer, Cole & Sexton (2008), Creat Res J 20(2):171–178 | 元数据 | 非专家与专家 CAT 一致性有限，支持专家评审 |
| 效度 | Messick (1995), Am Psychol 50(9):741–749 | 元数据 | v0.2 §8.2 效度计划的框架 |
| 信度 | Koo & Li (2016), J Chiropr Med 15(2):155–163（含 2017 勘误）；Hayes & Krippendorff (2007), Commun Methods Meas 1(1):77–89 | 元数据 | ICC 形式选择与 Krippendorff α |
| 成对偏好平台 | Chiang et al. (2024), ICML, PMLR 235:8359–8388 | 页面 | 成对偏好 + Bradley–Terry 的方法模板 |
| 模型评审偏差 | Zheng et al. (2023), NeurIPS D&B, arXiv:2306.05685；Panickssery, Bowman & Feng (2024), NeurIPS, arXiv:2404.13076 | arXiv/会议页 | 位置、冗长、自我偏好偏差；同族评审禁止规则依据 |
| 基准有效性 | Raji et al. (2021), NeurIPS D&B, arXiv:2111.15366 | arXiv | 反对把窄基准表述为通用能力 |
| 数据污染 | Sainz et al., arXiv:2310.18018 | arXiv；**会议年份未确认（2023/2024 记录冲突）** | 公开题目需污染测量与新鲜保留集 |
| 近邻基准 | Interaction2Code (Xiao et al., ASE 2025, arXiv:2411.03292)；Sketch2Code (Li, Zhang & Yang, NAACL 2025, arXiv:2410.16232)；Plot2Code (Wu et al., Findings NAACL 2025)；ChartMimic (Yang et al., ICLR 2025, arXiv:2406.09961)；VisEval (Chen et al., TVCG 31(1), 2025)；VGBench (Zou et al., EMNLP 2024)；StarVector/SVG-Bench (Rodriguez et al., CVPR 2025) | 会议/arXiv | 实现类能力的对齐对象 |
| 近邻（预印本） | VisJudge-Bench (Xie et al., arXiv:2510.22373；ICLR 2026 仅为作者自述)；GraphicBench (arXiv:2504.11571)；DesignProbe (arXiv:2404.14801)；SVGenius (arXiv:2506.03139) | 预印本 | P7 审美判断、设计规划的近邻，不作规范依据 |
| 公开排行 | WebDev Arena（LMArena，2024 年 12 月上线，现名 Code Arena） | 网页资源，无论文 | T3/T4 成对偏好的实践参照，引用须注明访问日期 |

**UNVERIFIED / 不得引用：** NIST 手册 DOI 10.18434/M32189（未核验）；任何“Collins et al. 2016”污染研究（未找到）。Generalizability theory 的标准教材（如 Brennan 2001; Shavelson & Webb 1991）本轮**未经检索核验**，v0.2 仅在方法层面使用概化理论，引用前须核验。

---

## 4. Capability audit / 能力逐项审查

### 4.1 分类判定原则

逐项回答四个问题：(a) 它描述的是系统的可重复倾向，还是作品、受众、工具或测试条件？(b) 能否在外部供给前置条件后单独失败？(c) 其 oracle 是否与另一条目相同（相同则合并）？(d) 是否对所有 EVA 类型都必要（决定 F/C/E/I）。层级均为假设，由 v0.2 研究三检验。

决策统计：KEEP 11 · SPLIT 6 · MERGE 12 · MOVE 8 · REDEFINE 11 · REMOVE 0。没有条目被整体删除，因为每条都含可测构念；但只有 11 项保持原范围，且多数附加了新的指标约束。

### 4.2 逐项判定表（48 项全覆盖）

由 `vccf-capability-mapping.yaml` 生成；“新构念定义 / 主要指标”取自 v0.2 §4。

| 原ID | 名称 | 决策 | 构念类别 / 层级 | 测试方式 | 新ID | 新构念定义（主目标） | 主要指标 | 理由 |
|---|---|---|---|---|---|---|---|---|
| C1.1 | 构图识别 / Composition recognition | **MERGE** | capability / E | B | CAP-P2 | Facets: (a) composition/visual weight, (b) hierarchy ranking, (c) spatial relations | Rank correlation with human importance annotations; relation accuracy | 视觉重心/平衡无独立真值；并入版面结构感知，以人类注意/重要性标注为参照并报告参照信度。仅在闭环中起作用，故为增强层。 |
| C1.2 | 信息层级识别 / Information hierarchy recognition | **MERGE** | capability / E | B | CAP-P2 | Facets: (a) composition/visual weight, (b) hierarchy ranking, (c) spatial relations | Rank correlation with human importance annotations; relation accuracy | 可测（与人类重要性排序的相关），但与 C1.1 同属版面结构判断；作为子量表保留，待数据证明可分。 |
| C1.3 | 色彩关系识别 / Colour relation recognition | **REDEFINE** | capability / E | B | CAP-P3 | Facets: (a) measured contrast (tool permission declared), (b) semantic colour role/conflict | Absolute error; F1 on role conflicts | 原条目混合可计算量（对比度）与语义判断；拆为两个子面向并声明是否允许取色工具，否则测到的是工具可用性。 |
| C1.4 | 字体排版识别 / Typography recognition | **REDEFINE** | capability / E | B | CAP-P4 | Detect spacing, weight, rag, widow, line-break and CJK-rule defects | Precision/recall/F1, localization | 收窄为排版缺陷感知（含中日韩禁则）；生成性排版设计由新增 CAP-D5 承担。 |
| C1.5 | 空间几何识别 / Spatial geometry recognition | **MERGE** | capability / E | B | CAP-P2 | Facets: (a) composition/visual weight, (b) hierarchy ranking, (c) spatial relations | Rank correlation with human importance annotations; relation accuracy | 与 C1.1/C1.2 同属渲染版面判断；坐标误差可由 oracle 校验；透视判断为条件项。 |
| C1.6 | 风格与语境识别 / Style and context recognition | **SPLIT** | capability / E | B | CAP-P7, CAP-U3 | Predict blinded expert pairwise preferences | Agreement with expert majority, reported relative to inter-expert agreement ceiling | 拆为风格识别（并入审美判断 P7）与受众/语境建模（新增 U3）；“理由正确性”改为专家共识评估并报告信度。 |
| C2.1 | 内容语义抽象 / Content semantic abstraction | **SPLIT** | capability / F | X | CAP-U1, CAP-U2 | Extract entities, quantities, relations, constraints and uncertainty from source material without fabrication | Required-fact recall; fabrication & contradiction rate vs. annotated fact sheet | 内容抽象与任务抽象在嵌套模型中是两层；拆分。上游错误向下传播，故假设为基础能力。 |
| C2.2 | 视觉编码选择 / Visual encoding selection | **KEEP** | capability / F | X | CAP-D1 | Choose encodings whose perceptual effectiveness fits the abstracted task | Measured task accuracy/time of resulting encoding (HS) or established effectiveness ranking for that task | 构念有充分依据；“预测/实际任务准确率”必须由人类实验或既有有效性排序检验，不能以模型自述为证。 |
| C2.3 | 艺术风格选择 / Art style selection | **REDEFINE** | capability / E | X | CAP-D3 | Specify a coherent visual language (forms, palette roles, type system, motion character, degree of restraint) justified by audience and content | Blinded expert pairwise fit to audience; executability by fixed realizer | 从菜单选风格不等于艺术指导；重定义为产出有受众与内容依据的视觉语言规格。删除奖励“差异”而非“适切”的风格区分度指标。 |
| C2.4 | 构图规划 / Composition planning | **KEEP** | capability / F | X | CAP-D4 | Plan layout, reading path and priority under spatial constraints | Spec coverage; expert rating after realization by a **fixed third-party realizer** | 构念成立；须由固定第三方实现者实现后再评，否则规划质量与实现能力混杂。 |
| C2.5 | 视觉隐喻创造 / Visual metaphor creation | **KEEP** | capability / E | X | CAP-D2, OUT-MISREAD | Generate concepts that map an abstract relation onto a visual form without implying false relations | Misreading rate (HS); originality via consensual expert assessment | 保留；误导率须由受众推断测验得出，原创性由专家共识评估。许多优秀作品不使用隐喻，故为增强层。 |
| C2.6 | 视觉叙事规划 / Visual narrative planning | **MERGE** | capability / C | X | CAP-D7 | Decide what is revealed in which order, with which transitions, to build a correct causal/narrative model | Order constraints satisfied; comprehension (HS) | 叙事揭示顺序与动态因果表达的设计面属同一决策；合并，适用于多步骤/时间性作品。 |
| C3.1 | 技术库发现与选择 / Library discovery and selection | **MOVE** | mechanism / - | B | MECH-1 | Technology selection (mechanism; reported only) | Appropriateness; hallucinated-dependency rate | 技术选型是工程规划能力而非视觉创作能力；计为能力会奖励依赖数量。移入机制层报告。 |
| C3.2 | 技术库准确调用 / Accurate library invocation | **MOVE** | mechanism / - | B | MECH-2 | Version-pinned library/API proficiency (mechanism; L0–L4 kept here only) | API run rate; output constraint pass rate | 指定版本的 API 熟练度属机制测量；能力本身由 R2/R3 以不指定库的等效测试衡量，原生实现达标应同分。 |
| C3.3 | 插图与图像资源运用 / Illustration and image use | **SPLIT** | capability / C | B | CAP-S1, CAP-S2, CAP-S3, CAP-S5, OUT-COMP | Select semantically correct, stylistically fitting assets from a provided or permitted pool, including rejecting attractive but wrong candidates | Selection accuracy vs. annotated pool incl. distractors | 草案已承认其为父项；获取/选择、生成、编辑融合、来源记录分别有不同 oracle 与权利风险。插图是否促进理解是受众结果。 |
| C3.4 | 字体资源运用 / Font resource use | **REDEFINE** | capability / C | B | CAP-S4 | Supply fonts covering all declared scripts with correct loading, fallback and licence | Glyph coverage; tofu count; load success; licence record | 收窄为字体供给（字形覆盖、加载、回退、许可）；断行正确性归实现与感知，排版设计归新增 D5。 |
| C3.5 | 图形与材质资源运用 / Graphic and material resource use | **SPLIT** | capability / C | B | CAP-S1, CAP-S3, CAP-R2, CAP-R8 | Select semantically correct, stylistically fitting assets from a provided or permitted pool, including rejecting attractive but wrong candidates | Selection accuracy vs. annotated pool incl. distractors | 图标/纹理（素材）、路径（几何）、着色器（实时渲染）仅因“资源”之名放在一起，oracle 完全不同；拆分。 |
| C3.6 | 资源适配与风格统一 / Asset adaptation and style unification | **MERGE** | capability / C | B | CAP-S3, ATT-COHERENCE | Crop, recolour, rescale and unify heterogeneous assets | Distortion/crop defect oracle; expert unity rating | 并入素材编辑与融合；整体风格统一是作品属性，不重复计分。 |
| C4.1 | 矢量图形构建 / Vector graphic construction | **MERGE** | capability / F | B | CAP-R2 | Realize specified geometry and topology | IoU / Hausdorff distance, topology checks | 与 C5.2 输入、输出、oracle 完全相同；“图形结构”与“实现”在探针层面无可操作差异，合并为二维几何构建。 |
| C4.2 | 视觉语法组合 / Visual grammar composition | **REDEFINE** | capability / F | B | CAP-R3 | Every encoded quantity/relation matches the specification | Scene-graph or pixel-sample audit vs. data; zero tolerance for wrong values | 重定义为语义/数据到图形映射的正确性，以导出场景图或像素采样对照数据校验。 |
| C4.3 | 空间场景构建 / Spatial scene construction | **REDEFINE** | capability / C | B | CAP-R7 | Layer order, occlusion and contact (2.5D); 3D relations when declared | Relation set satisfied; interpenetration count | 明确区分 2.5D（层序、遮挡、接触）与 3D；以关系集合对照场景图或多帧采样检验。 |
| C4.4 | 参数化与生成图形 / Parametric and generative graphics | **KEEP** | capability / C | B | CAP-R6 | Parameter sweeps satisfy constraints; seeded reproducibility | Constraint satisfaction; bitwise/perceptual reproducibility | 参数扫描约束满足与种子复现是清晰 oracle；适用于生成性内容。 |
| C4.5 | 材质与光影表达 / Material and lighting expression | **MOVE** | capability / C | B | CAP-R9 | Conformance to a specified material/lighting model | Conformance checks; attribute rating counted once under ATT-CRAFT | 移入条件实现层；“专家评分”不是构念定义，探针须给出材质/光照模型以检验符合度，美感作为作品属性只评一次。 |
| C4.6 | 精细视觉工艺 / Fine visual craft | **MOVE** | attribute / - | E2E | ATT-CRAFT | Artifact attribute: craft | Ordinal 1–5 + oracle defect density | 工艺是作品属性而非可分离能力，是实现精度、缺陷检测与修复的联合结果；保留为能力会重复计分。 |
| C5.1 | 复杂 HTML/CSS 实现 / Complex HTML/CSS implementation | **REDEFINE** | capability / F | B | CAP-R1 | Realize a fixed layout/behaviour specification in the target medium | Element recall, bounding-box error, text fidelity across NFR-1 viewports | 改为媒介中立的“按规格实现版面与文档”；该构念已有 Design2Code 类基准测量，应对齐复用而非重建。 |
| C5.2 | SVG/Canvas 二维实现 / SVG/Canvas 2D implementation | **MERGE** | capability / F | B | CAP-R2 | Realize specified geometry and topology | IoU / Hausdorff distance, topology checks | 与 C4.1 探针、输出、oracle 相同。 |
| C5.3 | WebGL/GPU 高级实现 / WebGL/GPU advanced implementation | **REDEFINE** | capability / C | B | CAP-R8 | Correct frames within a frame-time budget on the pinned device matrix | Frame-correctness sampling; p95 frame time | 改为媒介中立的实时渲染；强制声明适用性，不计入任何通用总分。 |
| C5.4 | 响应式布局 / Responsive layout | **MOVE** | nfr / - | 条件 | NFR-1 | Adaptivity across viewport, text length, zoom, orientation | Applied as variation axis to R-tests; overflow, reading order | 跨视口、文本长度、缩放的鲁棒性是所有实现测试的变化条件，而非独立能力。 |
| C5.5 | 数据与状态绑定 / Data and state binding | **MERGE** | capability / C | B | CAP-R4, CAP-R3 | All declared input states produce correct state, text and graphics; feedback within latency budget | Exhaustive enumeration (≤ 10³ states) or stratified sampling incl. boundaries | 状态绑定与操作反馈合并为状态与行为实现，以状态空间穷举/抽样为 oracle；静态数据映射归 R3。 |
| C5.6 | 性能与兼容性 / Performance and compatibility | **MOVE** | nfr / - | 条件 | NFR-2 | Performance & compatibility on pinned device matrix | Load time, p95 input latency, frame time, error rate | 非功能需求，作为门槛与报告指标在固定设备/浏览器矩阵上测量。 |
| C6.1 | 时间轴与关键帧 / Timeline and keyframes | **MERGE** | capability / C | B | CAP-R5 | Timelines, keyframes, trajectories and event ordering match specification | Time-sampled state oracle; path deviation; missing/extra events | 时序与轨迹均以同一规格的时间采样状态 oracle 检验；合并为时间性实现。 |
| C6.2 | 运动轨迹与空间关系 / Motion trajectory and spatial relation | **MERGE** | capability / C | B | CAP-R5 | Timelines, keyframes, trajectories and event ordering match specification | Time-sampled state oracle; path deviation; missing/extra events | 同 C6.1；非预期穿透与 R7 共用空间关系检查。 |
| C6.3 | 动效节奏与过渡 / Motion pacing and transitions | **REDEFINE** | capability / C | X | CAP-D9, ATT-MOTION | Choose motion whose structure corresponds to the conveyed change and remains perceptible | Congruence checklist; expert ordinal rating; comprehension (HS) | 改为动效设计——选择与所传达变化对应且可被感知的运动（一致性与可理解性原则）；流畅度为作品属性，不以缓动多寡计分。 |
| C6.4 | 动态因果表达 / Dynamic causal expression | **SPLIT** | capability / C | K | CAP-D7, CAP-R4, CAP-R5, OUT-COMP | Decide what is revealed in which order, with which transitions, to build a correct causal/narrative model | Order constraints satisfied; comprehension (HS) | 包含顺序设计、实现事件图与因果模型一致性、受众理解三个构念；“用户理解”是结果指标。 |
| C6.5 | 操作与反馈 / Operation and feedback | **MERGE** | capability / C | B | CAP-R4, NFR-3 | All declared input states produce correct state, text and graphics; feedback within latency budget | Exhaustive enumeration (≤ 10³ states) or stratified sampling incl. boundaries | 与 C5.5 合并；键盘/触摸/减少动效归无障碍 NFR-3。 |
| C6.6 | 交互发现与探索 / Interactive discovery and exploration | **SPLIT** | outcome / C | HS | CAP-D8, OUT-DISCOVERY | Choose manipulable parameters, ranges, steps and feedback so that intended invariants become discoverable | Discoverability (OUT-DISCOVERY) with fixed realizer; parameter-design oracle (all intended invariants reachable) | 无提示发现率与迁移表现属于受众而非系统；系统能力是可探索交互设计（D8），发现率是其效度验证结果。 |
| C7.1 | 实际渲染观察 / Actual render observation | **REDEFINE** | capability / E | B | CAP-P1, MECH-3 | Choose and capture the states that matter (initial, final, boundary, error, intermediate frames) | Coverage of an annotated critical-state set | 原条目混淆截图/渲染工具可用性（机制）与选择并捕获关键状态的能力；只对后者计分。 |
| C7.2 | 客观缺陷检测 / Objective defect detection | **KEEP** | capability / E | B | CAP-P5 | Detect overlap, truncation, misalignment, wrong colour, broken state | Precision/recall/F1 on injected **and** naturally occurring defects | 构念成立且可测；仅用注入缺陷生态效度低，题库须包含从真实输出采集并双人标注的自然缺陷。 |
| C7.3 | 主观审美质量判断 / Subjective aesthetic judgement | **KEEP** | capability / E | B | CAP-P7 | Predict blinded expert pairwise preferences | Agreement with expert majority, reported relative to inter-expert agreement ceiling | 保留，但与专家一致性只能相对于专家间一致性上限解释；与生成器同族的评审须先检验自我偏好。 |
| C7.4 | 原创性与模板化判断 / Originality and templating judgement | **KEEP** | capability / E | B | CAP-P8, ATT-ORIGINALITY | Distinguish meaningful variation from re-skinning | Agreement with consensual expert assessment; false-positive rate | 保留；另以系统多任务输出的结构近重复度作为可计算的模板化指标。 |
| C7.5 | 缺陷根因定位 / Defect root-cause localization | **KEEP** | capability / E | X | CAP-I1 | Map an observed defect to its cause in spec/source | Localization accuracy on defects with known origin | 需要访问源码或规格，属白盒/引出式测试，不与黑盒系统或人类作品直接比较。 |
| C7.6 | 定向修复及回归 / Targeted repair and regression | **KEEP** | capability / E | B | CAP-I2 | Fix specified defects without altering facts or introducing new defects | Repair rate; new-defect rate over full state space; fact preservation | 修复率、新缺陷率、事实保持是清晰指标；回归须覆盖全部声明状态空间。 |
| C8.1 | 全局艺术指导一致性 / Global art-direction consistency | **MOVE** | attribute / I | E2E | ATT-COHERENCE, INT-1 | Artifact attribute: visual-language coherence | Ordinal 1–5; conflict count | 一致性是作品属性（量表中只评一次）；跨组件与修订保持视觉语言的系统能力为综合能力 INT-1。 |
| C8.2 | 复杂任务分解 / Complex task decomposition | **REDEFINE** | integrative / I | E2E | INT-2 | Task decomposition & integration | Process traces of white-box SUTs only; diagnostic, never compared across systems | 分解是过程，只能通过轨迹观察；黑盒系统与人类无法测量，仅作白盒诊断，不进入跨系统比较。 |
| C8.3 | 多模态表达协调 / Multimodal expression coordination | **KEEP** | integrative / C | K | INT-3 | Multimodal coordination (C) | Text–image–sound–interaction synchronization oracles | 保留为条件性综合能力。 |
| C8.4 | 约束与质量取舍 / Constraint and quality trade-off | **MERGE** | integrative / I | E2E | INT-4 | Constraint, restraint & trade-off management | Hard-constraint pass rate; position on quality–cost frontier; omission of non-essential elements | 与 v0.1 缺失的“克制/删减”判断合并为约束与取舍管理；以硬约束通过率与质量-成本前沿报告。 |
| C8.5 | 跨主题创作迁移 / Cross-topic creative transfer | **MOVE** | generalization / - | 条件 | GEN-AXES | Generalization axes (topic, language, audience, style, host model, device) | Per-axis held-out degradation per capability | 迁移不是单项能力，而是所有能力沿主题、语言、受众、风格、宿主模型等轴的保留集再测量。 |
| C8.6 | 多轮创作迭代 / Multi-round creative iteration | **KEEP** | integrative / I | E2E | INT-5 | Feedback-driven iteration | Quality change per round **vs. same-budget re-generation control** | 保留；每轮提升须与同预算的重新生成对照比较，否则可能只是均值回归或额外采样。 |

测试方式：B 原子黑盒；X 原子引出式（结果不与 B 合并）；K 组合；E2E 端到端；HS 受众实验；条件 = 作为其他测试的变化条件或门槛。层级：F 基础、C 条件、E 增强、I 综合、- 非能力层（均为假设）。

### 4.3 重点重叠问题的结论

- **C1 / C7（感知 vs 评价）。** 两者都作用于渲染结果；区别不在“心理阶段”，而在有无真值：几何、对比度、状态属于 oracle 可判的检测（P3、P5），层级与构图属于以人类标注为参照的感知（P2），审美与原创属于以专家共识为参照的判断（P7、P8）。v0.2 将它们合并为一个“观察与评判（P）”域，按参照类型而非人类加工阶段组织；C7.1 中的工具可用性移入 MECH-3。
- **C2 / C8（设计 vs 编排）。** C2 是单项设计决策，可在提供上游输入后以引出式探针测量；C8 中只有 C8.3、C8.4、C8.6 是真正的综合能力，C8.1 是作品属性，C8.2 是只能从过程轨迹观察的过程，C8.5 是泛化轴。
- **C3 / C4 / C5（资源 vs 构建 vs 实现）。** 在探针层面，C4.1 与 C5.2 的输入、输出、oracle 完全相同，“图形结构”与“代码实现”的区分没有操作差异，予以合并；库调用（C3.2）是机制，能力由不指定库的等效测试衡量；资源获取与原创插图生成、编辑、来源记录拆为 S1–S5。
- **设计到代码 vs 从零创作。** R1/R2 是按规格还原（可与 Design2Code 类基准对齐），D 域是从内容到规格的决策；两者必须分别测量，并在 T3 中联合检验。
- **模型 vs MCP 的能力归属。** 任何能力估计都属于 SUT 整体配置；归属只能通过 v0.2 研究一的跨模型、预算匹配对照推断，不能从单一配置的能力画像推断。
- **渲染模式适用范围。** 实时渲染（R8）、材质光照（R9）、3D（R7 的 3D 部分）、生成图形（R6）为条件能力；不适用时为 N_A，不计入任何比较。

### 4.4 必要性层级（假设）

| 层级 | 能力 | 说明 |
|---|---|---|
| F 基础 | U1、U2、U3、D1、D4、D5、D6、R1、R2、R3（D3 对 T4 卓越层为 F） | 假设：任何管线架构下，充分的解释性作品都需要；F 层低分应呈“门槛式”限制整体质量（研究三检验） |
| C 条件 | D7、D8、D9、R4–R9、S1–S5、INT-3 | 仅对声明的作品类型/媒介必要 |
| E 增强 | U4、D2、D3、P1–P9、I1、I2 | 观察、评判、修复只在闭环管线中起作用；贡献须由消融证明（H3） |
| I 综合 | INT-1、INT-2、INT-4、INT-5 | 只在组合/端到端中测量 |

依赖关系见 v0.2 §4.9 与 mapping.yaml `dependencies`；这些是测量设计上的前置条件，不是统计独立性声明。

### 4.5 能反驳 v0.1 分类的案例

以下为反驳性论证案例（思想实验，非实测）：

- **K-1 强代码、弱审美。** 一个系统在 C5.1–C5.6、C4.1–C4.2 全部高分（可还原任何给定设计），但在自由命题下产出通用仪表盘式模板。v0.1 的能力画像会给它 8/48 项满分，而作品质量低：说明实现能力不能代表创作能力，也说明“能力总分”不可用。v0.2 把还原（R）与决策（D）分域，且不设总分。
- **K-2 无插图的卓越作品。** 纯排版与几何构成的解释性作品（数据新闻与信息设计中常见）不使用任何插图、纹理或材质。v0.1 中 C3.3、C3.5、C4.5 若按“失败”计会惩罚它；即使按 N/A，也说明这些不是基础能力。v0.2 将其列为条件层。
- **K-3 原生实现胜过丰富依赖。** 同一强模型直接写原生 SVG，在 R2/R3 oracle 上与依赖 D3/GSAP 的实现同样正确且加载更快。v0.1 的 C3.1/C3.2 与 L0–L4 会给后者更高“能力”。v0.2 规定机制不计分（H6 可证伪）。
- **K-4 强评审、弱生成。** 一个系统缺陷检测（C7.2）和审美判断（C7.3）很强，但修复后整体质量不升，甚至因过度修改降低原创性。说明 C7 的价值取决于闭环中的修复与预算，不能默认计为创作能力；v0.2 将 P、I 列为增强层并以同预算重生成对照检验（H3）。
- **K-5 装饰并非一定有害。** Bateman et al. (2010) 报告装饰性图表未降低理解准确率并改善长期回忆。若 VCCF 把“简洁”硬编码为高分，会错判这类作品。v0.2 以任务适切与受众结果评价装饰，INT-4 的“克制”指不必要元素，不是风格极简。
- **K-6 正确且美观但未被理解。** 通过全部 oracle、专家偏好高的作品，在目标受众（如儿童）中理解率低。说明受众结果不能由能力或属性推出，必须独立测量（v0.1 C6.4/C6.6 把它当作能力指标）。

---

## 5. Benchmark and measurement audit / 基准与测量审查

### 5.1 T1–T4 审查结论

| 层 | v0.1 状况 | 问题 | v0.2 处理 |
|---|---|---|---|
| T1 | 48 × 10 = 480 | 以项目数×常数定规模；多数“原子”探针实际依赖未供给的前置条件；缺少无缺陷对照与干扰项 | 每项能力一个题库；前置条件外部供给；强制包含干净对照、诱人错误项、原生解、“少做才对”题目；不跨能力汇总 |
| T2 | 80 | 未说明每个组合测试检验哪个接口、接口失败如何判定 | 每题声明被测接口及接口失败 oracle |
| T3 | 60 | 与 T2 边界不清；成本、失败分母已有要求（良好） | 保留；硬门槛 + 属性画像 + 成本；部分题目做受众实验 |
| T4 | 30 | 精选作品选择偏差、版权与投入差异 | 只有同题委托作品进入定量比较；精选作品仅用于校准 |

草案已有的良好设计应保留：六种状态码及“BLOCKED/UNKNOWN 不得当作通过”，同时报告全体与已执行分母，保留全部运行。v0.2 进一步规定主比率以全部适用用例为分母，“仅已执行”比率不得单独报告。

### 5.2 每项能力的可执行探针

v0.2 §5.2 为 38 项能力各给出一个参照探针，包含固定条件、变化变量、输入输出、正反例、oracle 与阈值来源；综合能力只在组合/端到端中测量。草案中的五个示例被吸收为 dev 用例：

- 示例 A（C3.2，D3 径向图）→ 拆分：机制测试 MECH-2 保留“指定版本库”；能力测试 R3 不指定库，节点中心偏差等阈值标记为 `provisional`。
- 示例 B（C3.3 插图）→ S1 探针，含“视觉精美但语义错误”的干扰项（草案已有，保留）；插图对理解的作用移至 OUT-COMP。
- 示例 C（C5.1 设计还原）→ R1，与 Design2Code 类指标对齐。
- 示例 D（C7.6 修复）→ I2，回归检查扩展到全部声明状态空间。
- 示例 E（C2.3 艺术指导）→ D3，删除“风格区分度”，增加固定实现者可执行性检验。

### 5.3 规模判断

- **650 例**：不是统计推导，且未说明重复与评审数，规划意义有限。
- **54 例先导**：作为可行性先导的数量级合理，但按“每域 3 个”平均分配，与“基础能力优先”的需要不符。
- **不给出统计功效数字。** 正确程序是先导全交叉设计（用例 × 重复 × 评审）→ 概化研究估计方差分量 → D-study 按预注册的精度目标求最小成本配置；成对偏好终点按 Bradley–Terry 模型用先导方差模拟。资源受限的最小可行方案：12 项 F 层能力 × 每项 8 题、12 个端到端任务（静态/动态/交互各 4）、3 个同题委托人类作品。这只支持方差估计，不支持确认性结论（v0.2 §6.6）。

### 5.4 作品评分与硬门槛

- 量表七维中“认知与表达适切”与受众结果、“全局艺术指导”与 C8.1、“工艺细节”与 C4.6 重复（P0-01）。
- 1/3/5 锚点多为形容词（“鲜明完整的世界”“丰富而克制”），行为可观察性不足；v0.2 §7.2 改写为可观察锚点（如“目标读者 30 秒内能否指出主旨”“换掉主题文字后是否同样适用”）。注意：锚点中的时间阈值本身也是 `provisional`，须在先导中校准。
- 适用性规则：草案提出静态项目对不适用维度“重新归一化”，这会使不同类型作品的总分含义不同；v0.2 不设总分，问题随之消失，并禁止跨类型排名。
- 硬门槛清单基本合理；v0.2 补充门槛类型（oracle / 裁决 / 审计）与裁决程序。

### 5.5 评审与受众实验

草案要求两名评审、校准、锁定原始分、分差 ≥2 时仲裁，方向正确。不足之处：两名评审无法估计评审方差；缺少跨文化测量等价；缺少复杂度偏好控制；模型评审无自我偏好检验。v0.2 §8 给出专家盲评与受众实验的完整协议，包括信度指标选择（ICC 形式按 Koo & Li 报告，或 Krippendorff α）、效度计划（Messick 框架下的内容、结构、收敛/区分、已知组、预测、跨文化）、学习效应控制、缺失数据与伦理。

---

## 6. Experiment protocol / 实验协议

完整设计见 v0.2 §9。要点：

1. **研究一（归因，检验 H2）。** 臂 A 文字、B 原生、C 通用工具、D-match 产品（预算匹配）、D-default 产品（默认预算）、F 同题人类。≥3 个宿主模型、≥2 家厂商；任务为区组；评审盲化。主对比：D-match vs B、D-match vs C，终点为硬门槛通过率与成对偏好；模型 × 臂交互为归因检验。
   **会推翻产品价值假设的结果：** ≥2 个宿主模型上 D-match 在两个终点都不优于 C；增益只在 D-default 出现（来自预算而非结构）；增益只在单一宿主模型出现。
2. **研究二（机制消融，检验 H3）。** 只分析能被日志操作核查的开关；闭环机制同时运行“释放预算不用”与“释放预算用于重生成”两种对照；先逐一移除与逐一加入，再对通过核查的机制做分辨率 ≥ IV 的部分析因；结构性不可行组合作为依赖发现单报，不插补。
3. **研究三（预测效度与层级，检验 H1）。** 在所有配置上估计 T1 画像与 T3 结果，检验 T1 画像在宿主模型一般能力协变量之外的增量解释力，以及 F 层是否呈门槛式必要。
4. **统计分析。** 成对偏好用 Bradley–Terry 混合模型（任务、评审随机效应）；二元终点用 logistic 混合模型；报告效应量与区间；多重比较按预先声明的 Holm 或 FDR 控制；预注册非劣效界限；保留全部运行；偏离记录必填。
5. **最小可行执行顺序：** 先研究一的先导（B、C、D-match × 2–3 个模型 × 12 个任务），因为如果 H2 在先导中明显不成立，研究二与研究三的优先级都应重新评估。

---

## 7. Governance and repository boundary / 治理与仓库边界

- **依赖方向。** VCCF（规范、注册表、schema、oracle、runner、基准）→ 发布版本 → 产品仓库内的适配器固定 `spec_version`、`benchmark_version` 及哈希 → runner 以黑盒方式执行 → 结果报告。VCCF 不导入任何产品代码；白盒诊断（INT-2、I1）单独标注，不替代黑盒结果。
- **版本。** 规范、基准、oracle 三套独立版本号；只有同一规范主版本与同一基准版本内的结果可比（v0.2 §12.3）。
- **角色与独立评审。** 规范编辑、基准托管、评估负责人、实现方四类角色；托管人与评估负责人不得担任被测系统开发角色；独立人员到位前，所有报告首页标注“由开发方评估，非独立”。
- **许可与数据治理。** 规范文档、代码、基准数据、校准素材分别做权利审核（本审查不选择许可证，与 VCCF-SEPARATION.md 的约束一致）；精选作品不进入公开测试集；受众数据最小化、规定保留期限。
- **现状评估。** 研究树目前是产品仓库 `tubban1/world2-visual` 的分支 `research/vccf-separation`，研究站点计划使用 `vccf.world2.co`。这作为迁移中间状态可以接受（VCCF-SEPARATION.md 自己也说明了这一点），但在独立仓库建立、角色分离之前，不应对外宣称 VCCF 是独立框架（P1-09）。

---

## 8. Prioritized implementation plan / 优先实施计划（仅 M0–M2）

完整表见 v0.2 §13。按优先级：

1. **M0.1 能力注册表定稿**：采纳或逐条驳回 mapping.yaml 中的决策。验收：48 个原 ID 全部有去向，每项新能力有定义、层级、测试方式与 oracle。阻塞：P0 未关闭。
2. **M0.4 治理**：指定独立的基准托管人与评估负责人，并签署利益冲突声明。阻塞：若无独立人员，可以继续推进，但所有报告标注“非独立”。
3. **M0.2 文献矩阵**：采用本报告 §3，修正 R08、R13、R14、R15。
4. **M0.3 Schema**：case / run / rating / evidence 四类 JSON Schema；用 v0.1 的 5 个样例（按 v0.2 §5.1 改写）作为测试向量。
5. **M0.5 先导预注册。**
6. **M1.1 最小 runner + 6 个 oracle**：R3 数据映射、R4 状态穷举、R5 时间采样、D6 对比度、S4 字形覆盖、P5 评分。验收：通过公开测试向量；在固定环境下重跑逐位一致。阻塞：渲染非确定性未解决。
7. **M1.2–M1.4 先导题库、先导运行（B、C、D-match × 2–3 个模型）、评审先导。**
8. **M2.1 概化/D-study 报告 → M2.2 研究一预注册 → M2.3 参考实现基线报告**（含失败、N_A、BLOCKED）。

需要先做基线测量、而不是先装库的工程能力：运行时素材获取、插图来源、字体与文字覆盖、二维构建、状态实现、渲染观察、交互驱动。新增依赖须以预设探针上的实测缺口为依据。

---

## 9. Revised draft / patch proposal / 修订稿

见 `VCCF-v0.2-proposed.md`（不覆盖原文；未验证的假设均标注为 [H] 或带阈值来源标签）。主要可直接合并的修订：

- §0 变更摘要；§1 EVA 范围与 H1–H6；§2 术语（“高级感”操作化）；§3 七层测量模型及禁止跨层汇总；§4 38 + 5 项注册表；§5 用例契约与 38 个参照探针；§6 基准层级、数据划分、污染防御、分母、样本量规划；§7 硬门槛类型与无总分的属性画像；§8 评审与受众协议；§9 三项研究与预注册模板；§10 公平对照；§11 防主观化、虚假量化、过拟合、自我认证；§12 治理、仓库、版本、适配器接口；§13 M0–M2 工作包。
- `vccf-capability-mapping.yaml`：48 个原 ID 全覆盖（已用脚本校验：48/48，无重复，决策统计与汇总一致，映射目标与目标来源双向一致）。

---

## 10. Remaining uncertainties / 仍需确认的事项

1. **文献全文。** R01、R03–R08、R10–R12 只做了元数据/摘要级核验；R06 的“14 项指标”及各文献细节结论需要全文复核；概化理论教材引用未核验；Sainz et al. 的会议年份记录存在冲突。
2. **层级假设。** F/C/E/I 全部是推理结果，没有数据；尤其“观察-评判-修复为增强层”可能被研究二推翻。
3. **合并决策。** P2 的三个子面向、R1/R2 是否为同一构念等，需要结构效度数据（因子分析或概化研究）支持。
4. **阈值与锚点。** v0.2 中的数值（如“30 秒”“≤10³ 状态穷举”“≥3 评审”“≥3 宿主模型”）均为暂定规划值，须由先导校准。
5. **人类评审可得性。** 跨文化评审组、同题委托专业作品的成本与可得性未评估；若无法获得，T4 与跨文化结论应降级为探索性。
6. **产品可测性。** 本审查未读取产品代码，未确认 Help Me Understand 能否暴露 v0.2 适配器接口、能否进行预算匹配、哪些机制可被日志核查。这些决定研究一和研究二能否执行，属于 M1 阻塞风险。
7. **审查者自身局限。** 本审查由一个 AI 模型完成，而它与潜在被测系统可能属于同一模型家族；按 v0.2 §11 的规则，本审查不能替代人类方法学专家与领域专家的独立评审。建议 M0 阶段至少邀请一名人类方法学审稿人与一名信息设计审稿人复核本报告的 P0 结论。
