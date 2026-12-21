# agent-skills

个人跨 agent 开发工作流技能库：从想法到复盘的完整闭环，中文编写、术语保留英文，接入任何支持 skills 的 coding agent。

灵感与大量实现思路来自 [mattpocock/skills](https://github.com/mattpocock/skills)（参考其[中文版](https://github.com/vinvcn/mattpocock-skills-zh-CN)）与 [cursor/plugins 的 pstack](https://github.com/cursor/plugins/tree/main/pstack)，感谢 Matt Pocock 与 pstack 作者的分享。

## 这是一套什么

一个完整的开发循环，每个 skill 独立可用，也能串成流水线：

```
grilling 追问 ──► requirements-design / to-spec 设计归档 ──► to-tickets 拆任务
     ──► implement（用 tdd）──► create-verification-skill 项目验证
          ──► code-review 评审 ──► handoff 交接 ──► retro 复盘 ──► correct 根治
```

## Skill 总览

### requirements/ 需求与规划

| Skill | 一句话 | 调用 |
|---|---|---|
| [grilling](skills/requirements/grilling/SKILL.md) | 追问式访谈：design tree + frontier，facts 自己查、decisions 用户定，问到共同理解为止 | 自动触发 / `/grilling` |
| [requirements-design](skills/requirements/requirements-design/SKILL.md) | 交互式需求设计：方案对比、用户故事、测试 seams、验收标准 → `docs/specs/` | 自动触发 / `/requirements-design` |
| [to-spec](skills/requirements/to-spec/SKILL.md) | 把当前会话**纯归档**成 spec（不访谈），含标准 spec 模板 | `/to-spec` |
| [to-tickets](skills/requirements/to-tickets/SKILL.md) | 拆成 tracer-bullet 垂直切片 ticket：单 context 可完成 + blocking 依赖图 | `/to-tickets` |

### engineering/ 实现与验证

| Skill | 一句话 | 调用 |
|---|---|---|
| [implement](skills/engineering/implement/SKILL.md) | 按 ticket 实现：TDD → 定期检查 → commit → 自评审 | `/implement` |
| [tdd](skills/engineering/tdd/SKILL.md) | red→green 循环参考：好测试、seams、四大反模式、循环规则 | 自动触发 |
| [create-verification-skill](skills/engineering/create-verification-skill/SKILL.md) | 为项目生成专属验证 skill：驱动真实应用、留证据、亲手证明可用 | `/create-verification-skill` |
| [code-review](skills/engineering/code-review/SKILL.md) | 双轴评审：本仓库规范轴 + spec 忠实轴 + smell 基线 | 自动触发 / `/code-review` |

### process/ 会话与治理

| Skill | 一句话 | 调用 |
|---|---|---|
| [setup](skills/process/setup/SKILL.md) | 在项目里初始化约定（tracker、spec 目录、验证 skill 目录） | `/setup` |
| [handoff](skills/process/handoff/SKILL.md) | 会话压缩成交接文档，新会话无缝续接 | `/handoff [下一会话用途]` |
| [retro](skills/process/retro/SKILL.md) | 复盘一次会话：改进 agent 的环境（导航、检查、标准、工具经济） | `/retro` |
| [correct](skills/process/correct/SKILL.md) | 根治反复错误：架构 > 类型 > lint > 测试 > 文档，规则↔手段对照表 | `/correct` |

完整工作流图与衔接说明见 [docs/workflow.md](docs/workflow.md)，设计调研笔记见 [docs/research.md](docs/research.md)。

## 安装

### 方式一：skills.sh 安装器（推荐，多 agent 通用）

```bash
npx skills@latest add <你的GitHub用户名>/agent-skills
```

交互选择要装的 skills 和目标 agent（支持 Claude Code、Cursor、Codex、opencode、Windsurf、pi、Amp、Goose、Devin 等）。更新：`npx skills@latest update`。

只装单个 skill：

```bash
npx skills@latest add <你的GitHub用户名>/agent-skills --copy --skill skills/engineering/tdd
```

### 方式二：手动复制

把 `skills/<分类>/<skill>/` 整个目录复制到所用 agent 的 skills 目录：

| Agent | skills 目录 |
|---|---|
| Claude Code | `.claude/skills/`（项目）或 `~/.claude/skills/`（全局） |
| pi | `.pi/agent/skills/`（项目）或 `~/.pi/agent/skills/`（全局） |
| Cursor | `.cursor/skills/` |
| Codex | `~/.codex/skills/` |
| opencode | `~/.config/opencode/skills/` |

### 首次在项目里使用

装好后，在目标项目里先跑一次 `/setup`（把 tracker、spec 目录等约定写进 `docs/agents/dev-workflow.md`），之后按 [docs/workflow.md](docs/workflow.md) 的顺序使用。

## 约定

- **SKILL.md 格式**：YAML frontmatter 必含 `name`（kebab-case，与目录名一致）和 `description`（含触发条件）；正文中文、术语/skill 名/命令/路径保留英文；模板用 `<template>` 标签内联，保证单个 skill 可独立安装。
- **触发策略**：需要模型自主识别场景的（grilling、tdd 等）不设 `disable-model-invocation`；纯用户指令式的（to-spec、handoff 等）设为 `true` 以省 token。
- 添加新 skill 的规范见 [CONTRIBUTING.md](CONTRIBUTING.md)，frontmatter 校验：`node scripts/check-frontmatter.mjs`。

## 目录结构

```
agent-skills/
├── README.md
├── AGENTS.md                  # 本仓库自身的 agent 指南
├── CONTRIBUTING.md
├── docs/
│   ├── research.md            # 两个参考仓库的调研笔记
│   └── workflow.md            # 工作流总览与衔接
├── scripts/
│   └── check-frontmatter.mjs  # SKILL.md frontmatter 校验
└── skills/
    ├── requirements/          # grilling / requirements-design / to-spec / to-tickets
    ├── engineering/           # implement / tdd / create-verification-skill / code-review
    └── process/               # setup / handoff / retro / correct
```

## License

[MIT](LICENSE)
