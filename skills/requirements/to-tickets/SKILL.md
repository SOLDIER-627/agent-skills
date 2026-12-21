---
name: to-tickets
description: 把一个计划、spec 或当前会话拆成一组 tracer-bullet ticket，每个都小到能在单个全新 context window 内完成，并声明 ticket 之间的 blocking 依赖关系，发布到配置的 tracker。当用户说"拆任务/to-tickets/拆成ticket"时使用。
disable-model-invocation: true
---

# To Tickets：拆分任务

把计划、spec 或会话拆成一组 **ticket**：tracer-bullet 垂直切片，每个 ticket 声明阻塞它（blocking）的其他 ticket。

Issue tracker 的约定应由 `/setup` 写入 `docs/agents/dev-workflow.md`。若没有，提示用户先跑 `/setup`。

## 流程

### 1. 收集上下文

从当前会话上下文出发。用户传了引用（spec 路径、issue 编号或 URL）就先取回来，读完整正文与评论。

### 2. 探索代码库（可选）

还没探索过代码库就先探索，让 ticket 的标题和描述落在真实现状上：用项目的领域词汇（`GLOSSARY.md`），尊重相关区域的 ADR。

寻找 **prefactoring** 机会：先让改动变容易，再做那个容易的改动（"Make the change easy, then make the easy change"）。

### 3. 起草垂直切片

把工作拆成 **tracer bullet** ticket：

<vertical-slice-rules>

- 每片窄但**完整**地穿过所有层（schema、API、UI、tests）：是垂直切片，不是只切一层的水平切片
- 每片独立可演示或可验证
- 每片的体量以**一个全新 context window 能做完**为上限
- prefactoring 优先排在最前

</vertical-slice-rules>

给每个 ticket 标 **blocking edges**：必须先完成哪些 ticket 它才能开工。没有阻塞的 ticket 可以立即开始。

**宽改 refactor 是垂直切片的例外。** 宽改（wide refactor）指一个机械性修改（改列名、改共享符号类型）波及整个代码库，单个编辑点一旦改动就打断几千个调用点，任何垂直切片都无法独立保持绿色。这类改动排成 **expand–contract** 序列：先 expand——新旧形式并存，什么都没坏；再按波及面分批迁移调用点（按包、按目录），每批一个 ticket、都被 expand 阻塞，因为旧形式还在所以每批都能保持 CI 绿；最后 contract——没有调用方后删掉旧形式，这个 ticket 被所有迁移批次阻塞。当单批也无法保持绿色时，让批次共享一条 integration branch，全部阻塞一个最终的 integrate-and-verify ticket——绿色只在最终验证处兑现。

### 4. 向用户 quiz

以编号列表呈现拆分方案，每个 ticket 展示：

- **标题**：短描述性名字
- **Blocked by**：必须先完成的 ticket（没有则写"无，可立即开始"）
- **交付什么**：这个 ticket 做完后，哪条端到端的行为可用了

问用户：

- 粒度合适吗？（太粗 / 太细）
- blocking edges 对吗？每个 ticket 只依赖真正卡住它的 ticket？
- 有该合并或再拆的吗？

改到用户批准为止。

### 5. 发布到 tracker

- **本地 markdown** → 每个 ticket 一个文件，写入 `.scratch/<feature-slug>/issues/<NN>-<slug>.md`，按依赖顺序从 `01` 编号（阻塞者在前）。用下面的单 ticket 模板：一票一文件，绝不合并成一个大文件。
- **GitHub Issues 等** → 按依赖顺序（阻塞者在前）逐个 `gh issue create`，让 blocking edges 引用真实编号；平台有原生阻塞关系就用原生的。来源是已有 issue 时，每个 ticket 建成它的 sub-issue。打 `ready-for-agent` 标签。

之后按 **frontier** 推进：所有阻塞都已完成的那批 ticket。纯线性链就是从头做到尾。

不要关闭或修改父 issue。

## 本地 ticket 模板

<local-ticket-template>

# <NN>: <Ticket 标题>

**要做什么**：这个 ticket 做完后可用的端到端行为，从用户视角写，不写逐层实现清单。

**Blocked by**：阻塞本 ticket 的编号/标题，或"无（可立即开始）"。

**Status:** ready-for-agent

- [ ] 验收标准 1
- [ ] 验收标准 2

</local-ticket-template>

两种形式都**避免具体文件路径和代码片段**——它们很快过期。例外：prototype 产出的决策性片段（状态机、reducer、schema、类型形状）可内联并注明来源，只留决策密集的部分。

## 衔接

- 发布后 → 用 `/implement` 逐个领取 frontier 里的 ticket 开工。
