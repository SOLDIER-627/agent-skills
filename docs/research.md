# 调研笔记：两个参考仓库的结构与设计借鉴

> 本仓库的 skill 体系基于以下三个来源的调研整理而成（2025-12 调研，克隆于本地 `.research/`，完成后已清理）。

## 1. mattpocock/skills

<https://github.com/mattpocock/skills>

Matt Pocock（TypeScript 教育者）日常真实工程使用的 agent skills。核心特点：

- **小、易改、可组合**：不是 vibe coding 的"大而全" prompt，而是每个 skill 只做一件事；组合技能就是简单的转发调用（如 `grill-me` = 调用 `grilling`；`grill-with-docs` = 调用 `grilling` + `domain-modeling`）。
- **目录结构**：`skills/<category>/<skill-name>/SKILL.md`，分类：`engineering` / `productivity` / `misc` / `deprecated`（deprecated 保留 README 说明去留）。每个分类目录有自己的 `README.md`。
- **frontmatter 规范**（有 CI 脚本 `scripts/check-frontmatter.mjs` 用 yaml 解析器强校验）：
  - `name`：kebab-case，必填
  - `description`：一句话说明用途 + 触发条件（"Use when..."），必填；含 `": "` 或以 YAML 指示符开头的值要加引号
  - `disable-model-invocation: true`：不进入模型自动触发上下文，只能用户以斜杠命令调用（token 经济）
  - `argument-hint`：提示用户可传什么参数
- **正文风格**：写给 agent 看的流程指令，不是文档。多用 XML 风格标签包裹模板（`<spec-template>`），步骤化（## Process），明确"何时算完成"（Done when），强调把查找事实的活留给自己（dispatch sub-agent），把决策留给用户。

### 8 个需求 skill 对应的原始实现

| 需求 | 原始 skill | 核心思想 |
|---|---|---|
| 需求设计 | （无直接对应；综合 `grilling` + `to-spec` + pstack `architect`） | 交互式访谈后产出结构化设计文档 |
| grilling 追问 | `productivity/grilling` | **design tree**：每个 decision 分支出挂在其下的 decisions；按 **rounds** 逐轮处理，**frontier** = 前置已敲定、现在就能问的问题；每题编号 + 给推荐答案；措辞让"yes"即接受推荐；**找 facts 是 agent 的事（派 sub-agent），做 decisions 是用户的事**；frontier 清空才算完成 |
| to-spec 归档 | `engineering/to-spec` | 不访谈，纯综合已聊过的上下文 → spec 模板（Problem Statement / Solution / User Stories / Implementation Decisions / Testing Decisions / Out of Scope / Further Notes），发布到 issue tracker 并打 `ready-for-agent` 标签；先探测测试 **seams** 并与用户确认；避免文件路径与代码片段（很快过期），例外：prototype 产出的决策性片段 |
| to-ticket 拆分 | `engineering/to-tickets` | 拆成 **tracer bullet 垂直切片** ticket：每片窄但完整穿过所有层（schema/API/UI/tests）、可独立演示、**单个新 context window 内可完成**；每个 ticket 声明 **blocking edges**（被哪些 ticket 阻塞）；宽改 refactor 例外：expand-contract 序列；向用户 quiz 粒度与依赖是否正确后发布到 tracker（本地 markdown 或真实 tracker）；按 **frontier**（无阻塞的 ticket）推进 |
| create-verification-skill | pstack `create-verification-skill` | **访谈仓库而非用户**（Surface/Run/Drive/Observe/Isolate 五问）→ 生成项目本地验证 skill（Launch/Doctor/Drive/Evidence/Cleanup/Helpers 六节）+ feature map 种子 → **生成后必须自己端到端跑一遍证明可用**（launch→doctor→drive一个feature→存证→cleanup→证据仍在） |
| tdd | `engineering/tdd` | red→green 循环；好测试 = 通过 public interface 验证 behavior，测试即规格；**seams 先与用户确认**；四大反模式：implementation-coupled（测试实现细节）、tautological（断言重算逻辑本身）、mock drift（mock 与真实依赖漂移）、horizontal slicing（先写完所有测试再实现）；规则：Red before green、一次一片、重构不属于循环（归 code-review） |
| handoff 交接 | `productivity/handoff` | 把当前会话压缩成交接文档，写到 OS 临时目录（非工作区）；开头写明日期时间 + "当时为真，动手前先核对状态"；含"建议 skills"一节；引用其他工件（spec/plan/ADR/issue/commit/diff）而非复制；脱敏 secrets |
| 复盘 retro | `engineering/retro` | 复盘的对象是 agent 的**环境**而非代码：按类别找改进项（Navigation 导航指针 / Automated checks 自动检查 / Coding standards 该交给 reviewer 的规则 / Tool economy 工具调用经济 / No-ops 无效指令 / Information access 信息可达性），按严重度排序呈现给用户 |
| 纠错 correct | pstack `correct` | 针对**本仓库反复出现的错误类别**（同类错误出现 2 次即成一类）按最高可用层级根治：**架构 > 类型 > lint（报错要指明正确写法）> 测试 > 文档最后**；每个新检查必须**在真实历史错误上验证会失败**；在 agent instruction 文件维护"规则 ↔ 强制手段"对照表 |

### 值得借鉴的其他 skill

- `implement`：按 spec/ticket 实现，tdd 在先，结尾 code-review（本仓库已收录精简版）
- `code-review`：双轴评审（Standards 本仓库规范轴 / Spec 忠实需求轴），并行 sub-agent，附带固定 smell 基线（Fowler 代码坏味道），"仓库自定规范永远压过基线"（本仓库已收录精简版）
- `prototype`：抛弃式原型回答设计问题，LOGIC/UI 两分支，决策落库后原型进抛弃分支
- `implement-spec`：整张 ticket 图的多 sub-agent 编排（integration branch + frontier 调度 + merger subagent），过于重型，暂不收录
- `setup-matt-pocock-skills`：每个用这些 skill 的仓库先跑一次 setup，把 issue tracker、triage labels、domain docs 的约定写进 `docs/agents/*.md`（本仓库的 `setup` 即其精简版）

## 2. cursor/plugins 的 pstack

<https://github.com/cursor/plugins/tree/main/pstack>

Cursor 官方插件市场的 pstack 插件（60+ skills）。核心特点：

- 大量 **principle-\* 技能**（attack-the-premise、fix-root-causes、test-behavior-not-implementation 等）沉淀工程原则
- **维护型技能成对出现**：`create-verification-skill` / `maintain-verification-skill`（生成与维护分离，生成时引导用户进入维护循环）
- 与 mattpocock 相比更"重"，单 skill 平均更长；本仓库取其 `correct`、`create-verification-skill` 两个，做中文精简改写
- `architect`：写码前先画**两种**不同的 shape（类型/签名/模块边界），选每份状态只有一个 owner、每个任务只有一种做法、调用方需要知道最少的那种 —— 已并入本仓库 `requirements-design` 的方案对比环节

## 3. vinvcn/mattpocock-skills-zh-CN（中文化参照）

<https://github.com/vinvcn/mattpocock-skills-zh-CN>

mattpocock/skills 的第三方简体中文本地化。本仓库直接沿用其**翻译策略**：

- **正文与文档翻译成中文；skill 名、目录名、命令、代码块、路径、工具标识保持英文**，避免破坏安装与调用行为
- 领域术语保留英文原文（design tree、frontier、tracer bullet、seam、ticket、spec 等），首次出现可用中文注解
- frontmatter 的 `description` 用中文书写（模型检索触发不受语言影响）

## 4. 安装与分发方式（本仓库 README 的依据）

- **skills.sh 安装器**（多 agent 通用，主推）：`npx skills@latest add <owner>/<repo>`，交互选择要装的 skills 和目标 agent（claude code / cursor / opencode / windsurf / amp / pi / codex / goose / devin 等）；`npx skills@latest update` 更新；也可只装单个 skill：`npx skills@latest add <owner>/<repo>/tree/<sha>/skills/<category>/<skill> --copy`
- **Claude Code 插件**：`/plugin marketplace add <owner>/<repo>` + `/plugin install <name>@<marketplace>`
- **手动**：直接把 `skills/<category>/<skill>/` 目录复制到对应 agent 的 skills 目录（Claude Code: `.claude/skills/`；pi: `.pi/agent/skills/`；Cursor: `.cursor/skills/`）

## 5. 本仓库的取舍

- **只收开发工作流闭环**：需求设计 → grilling → to-spec → to-tickets → implement(tdd) → verification → code-review → handoff → retro/correct，外加 `setup` 基础配置，共 12 个
- 不收 principle-\*（原则散文名目繁多，需要时再补）；不收重型编排类（implement-spec 的多 sub-agent 调度对多数 agent 不通用）
- 全部中文改写，正文控制在各自必要长度，模板内联在 SKILL.md 中（不依赖外部文件，方便单个 skill 独立安装）
