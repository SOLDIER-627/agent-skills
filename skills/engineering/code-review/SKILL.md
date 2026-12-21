---
name: code-review
description: 双轴代码评审——从用户给的固定点（commit/branch/tag/merge-base）以来的变更，同时对照"本仓库规范"和"原始 spec"两个轴审查，结果并排呈现。当用户要 review 一个分支、PR、进行中的改动，或说"评审一下/review since X"时使用。
---

# Code Review：双轴评审

对固定点以来的变更做两轴评审：

- **Standards 轴**：代码是否符合本仓库文档化的编码规范？
- **Spec 轴**：代码是否忠实实现了原始 issue / spec？

有 sub-agent 能力时，两轴跑**并行 sub-agent**（各自全新 context window）互不污染，本 skill 汇总结果；没有 sub-agent 就自己依次做完两轴，但要保持两套关注点分开。

## 流程

### 1. 定锚固定点

用户说的固定点（commit SHA、分支名、tag、`main`、`HEAD~5`……）没给就问。diff = `git diff --merge-base <固定点>` + 未跟踪文件（`git ls-files --others --exclude-standard`）；commit 列表用 `git log <固定点>..HEAD --oneline`。

先确认固定点可解析（`git rev-parse`）且 diff 非空。坏引用或空 diff 应该在这里失败，而不是跑进两个评审之后。

### 2. 找 Spec 来源

按顺序找：commit message 里的 issue 引用（`#123`、`Closes #45`）→ 用户传的路径 → `docs/`、`specs/`、`.scratch/` 下匹配分支名或功能的 spec 文件 → 都没有就问用户；没有 spec 时 **Spec 轴跳过**并注明"无可用 spec"。

### 3. 找规范来源

搜出仓库里所有"代码该怎么写"的文档：`CODING_STANDARDS.md`、`CONTRIBUTING.md`、`AGENTS.md` 里的编码约定等。**仓库自定规范永远压过下面的 smell 基线**：仓库明确认可的东西，即使基线会标记也不标。

### 4. Smell 基线（Standards 轴随身携带）

无论仓库有没有规范， Standards 轴始终携带这份固定的 Fowler 坏味道基线（出自《Refactoring》第 3 章）。每条都是**带标签的启发式判断**（"疑似 Feature Envy"），不是硬性违规；工具已强制的跳过：

- **Mysterious Name**：名字不能揭示函数/变量/类型做什么或装什么 → 重命名；起不出诚实的名字说明设计是浑的
- **Duplicated Code**：同一逻辑形状出现在多个 hunk 或文件 → 提取共享形状，两处调用
- **Feature Envy**：方法对别的对象的数据比对自己的更感兴趣 → 把方法搬到它羡慕的数据上去
- **Data Clumps**：同几个字段/参数总是结伴出现（一个类型想出生了）→ 捆成一个类型传递
- **Primitive Obsession**：用原始类型/字符串顶替一个值得拥有自己类型的领域概念 → 给概念建小类型
- **Repeated Switches**：对同一类型的相同 switch/if 级联在改动里反复出现 → 用多态或共享 map 替换

### 5. 输出

两轴并排呈现，每条发现标注：文件、行号、轴别（Standards/Spec）、严重度（blocker / should-fix / nit）。Spec 轴的结论要落到验收标准逐条对照。**评审只报告，不改代码**；修复由用户决定（通常紧接着用 `/implement` 的会话做）。

## 衔接

- 发现的是"实现与 spec 不符" → 回 `/implement` 会话修；发现的是"spec 本身错了" → 回 `requirements-design` / `to-spec` 改文档。
- 评审后进入交付 → `handoff`。
