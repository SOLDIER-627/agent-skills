# 开发工作流：从想法到复盘的完整闭环

本仓库的 12 个 skill 覆盖一个完整的开发循环。每个 skill 都设计为**独立可用**，也可以按下面的顺序串成流水线。

```
想法/Issue
   │
   ▼
┌────────────────┐   只有模糊想法、需要压力测试思路
│   grilling     │────────────────┐
└────────────────┘                │
   │ 已达成共同理解                ▼
   ▼                      （追问补齐缺口）
┌────────────────────┐
│ requirements-design │  交互式产出结构化需求设计文档（方案对比、验收标准）
└────────────────────┘
   │
   ▼  对话已经聊透、只想归档
┌────────────────┐
│    to-spec     │  把当前会话综合成 spec 存档（不访谈、纯综合）
└────────────────┘
   │
   ▼
┌────────────────┐
│  to-tickets    │  拆成垂直切片 ticket，声明 blocking edges（依赖图）
└────────────────┘
   │
   ▼  按 frontier（无阻塞的 ticket）逐个领取
┌────────────────┐
│   implement     │  按 ticket 实现：tdd 驱动 → 全量测试 → commit
│   （内部用 tdd）│
└────────────────┘
   │
   ▼
┌─────────────────────────┐
│ create-verification-skill │  为本项目生成专属验证 skill（像用户一样驱动真实应用、留证据）
└─────────────────────────┘
   │
   ▼
┌────────────────┐
│  code-review   │  双轴评审：本仓库规范轴 + spec 忠实轴
└────────────────┘
   │
   ├──────────────► handoff：会话要中断？压缩成交接文档，新会话无缝续接
   │
   ▼
┌────────────────┐
│     retro      │  复盘本会话：改进 agent 的环境（导航、检查、标准、工具经济）
└────────────────┘
   │
   ▼
┌────────────────┐
│    correct     │  反复被纠正的同类错误 → 按最高层级根治（架构>类型>lint>测试>文档）
└────────────────┘
```

## Skill 一览

| 分类 | Skill | 用途 | 触发方式 |
|---|---|---|---|
| requirements | `grilling` | 追问式访谈，对计划/决策/想法做压力测试，直到达成共同理解 | 自动 + `/grilling` |
| requirements | `requirements-design` | 从想法产出结构化需求设计文档（含方案对比与验收标准） | 自动 + `/requirements-design` |
| requirements | `to-spec` | 把最近会话上下文归档成 spec，发布到 tracker | `/to-spec` |
| requirements | `to-tickets` | 把 spec/计划拆成带依赖关系的垂直切片 ticket | `/to-tickets` |
| engineering | `implement` | 按 spec/ticket 实现，TDD 驱动，结尾自评审 | `/implement` |
| engineering | `tdd` | red→green 循环参考：什么是好测试、seams、反模式、循环规则 | 自动 |
| engineering | `create-verification-skill` | 为当前项目生成专属验证 skill 并亲自证明可用 | `/create-verification-skill` |
| engineering | `code-review` | 双轴代码评审（规范 + spec） | 自动 + `/code-review` |
| process | `setup` | 在项目里初始化本工作流的约定（tracker、spec 目录、glossary） | `/setup` |
| process | `handoff` | 把当前会话压缩成交接文档给下一个会话 | `/handoff [下一会话做什么]` |
| process | `retro` | 复盘一次编码会话，提出环境改进项 | `/retro` |
| process | `correct` | 找出反复出现的错误类别并按最高层级根治 | `/correct` |

## 阶段间如何衔接

- **grilling → requirements-design**：grilling 的产物是"达成共同理解"；requirements-design 把理解落成文档。前者管问，后者管写。
- **requirements-design / to-spec 的分工**：`requirements-design` 是交互式的（信息不足就追问）；`to-spec` 是纯归档（对话已聊透，不再问任何问题）。
- **to-spec → to-tickets**：spec 是"要什么"，tickets 是"按什么顺序做"。ticket 必须小到**一个新 context window 内完成**。
- **to-tickets → implement**：按依赖图的 frontier 领 ticket；每个 ticket 一个独立上下文，正是 handoff 存在的原因。
- **implement → code-review**：实现会话结束时必须过一遍评审，refactor 也在这里做（不进 TDD 循环）。
- **任何时刻 → handoff**：上下文快满、要切任务、要下班，都先 handoff。
- **retro 与 correct 的分工**：`retro` 复盘"这次会话"找改进候选；`correct` 治理"反复出现的同类错误"。retro 发现的机械性问题可以直接交给 correct 根治。

## 首次在项目中使用

在目标项目里跑一次 `/setup`，把 issue tracker、spec/ticket 存放位置、验证 skill 输出目录等约定写进 `docs/agents/dev-workflow.md`。之后所有 skill 读取该配置；没有配置时使用文档中标注的默认值。
