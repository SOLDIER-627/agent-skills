---
name: setup
description: 在当前项目里初始化本 skill 工作流的约定：issue tracker 选择、spec/ticket 存放位置、验证 skill 输出目录、领域词汇表。首次在其他项目使用这套工作流时运行一次。当用户说"初始化工作流/setup 工作流"时使用。
disable-model-invocation: true
---

# Setup：初始化项目工作流

把"这套 skill 在本项目的约定"写进项目，一次配置、长期使用。这是 prompt 驱动的配置，不是确定性脚本：先探索、再汇报、确认后写入。

## 流程

### 1. 探索

读项目现状，别假设：

- `git remote -v`：是 GitHub / GitLab 仓库，还是纯本地？
- 根目录 `CLAUDE.md` / `AGENTS.md`：已存在哪个？里面是否已有 `## Agent skills` 小节？
- `GLOSSARY.md` / `docs/adr/`：领域词汇与架构决策记录是否已存在？
- `docs/agents/dev-workflow.md`：本 skill 是否已经跑过？
- `.scratch/`：是否已有本地 markdown ticket 的使用痕迹？
- 项目里已有的 skills 目录（`.claude/skills/`、`.pi/agent/skills/`、`.cursor/skills/`）：判断用户常用哪个 agent

### 2. 逐节问，每节先给推荐答案

一节一个问题，用户一个词就能接受。探索已经能定的，直接写不问。

**Section A：Issue tracker。** ticket 和 spec 发布到哪里：

- **GitHub**（有 GitHub remote 时推荐）：issues 走 `gh` CLI
- **GitLab**：issues 走 `glab` CLI
- **本地 markdown**（无 remote 或个人项目）：ticket 写 `.scratch/<feature>/issues/`，spec 写 `docs/specs/`
- **其他**（Jira、Linear 等）：请用户用一段话描述工作流，原样记录

**Section B：验证 skill 的输出目录。** 按用户实际用的 agent 定（探索已发现就不问）：Claude Code → `.claude/skills/`；pi → `.pi/agent/skills/`；Cursor → `.cursor/skills/`；多家都用 → 选一个主目录，其余写一行说明。

**Section C：领域文档。** 默认单上下文：根目录 `GLOSSARY.md` + `docs/adr/`。已有就不用动。

### 3. 确认草稿，然后写入

把下面两个东西的草稿给用户过目改完再写：

1. `docs/agents/dev-workflow.md`：

   ```markdown
   # 本项目工作流约定

   ## Issue tracker
   <GitHub / GitLab / 本地 markdown / 自定义描述>

   ## Spec 与 ticket 位置
   - spec：<路径>
   - ticket：<路径>

   ## 验证 skill 输出目录
   <路径>

   ## 领域文档
   <GLOSSARY.md 与 ADR 的位置；若无写"暂无，建议补">
   ```

2. `CLAUDE.md` / `AGENTS.md`（编辑已存在的那一个，都存在就都加；都没有则问用户建哪个，不替他选）追加：

   ```markdown
   ## Agent skills

   本项目工作流约定见 `docs/agents/dev-workflow.md`。
   ```

   已有 `## Agent skills` 小节就原位更新，不追加重复的，不动用户自己写的内容。

### 4. 完成

告诉用户配置完成，后续可以直接改 `docs/agents/dev-workflow.md`；只有换 tracker 时才需要重跑本 skill。
