# AGENTS.md — 本仓库自身的 agent 指南

你在维护一个**跨 agent 的中文开发工作流 skill 仓库**。任何改动前先读 `README.md` 与 `docs/workflow.md`。

## 导航指针

- 仓库结构与 skill 清单 → `README.md`
- 工作流设计与 skill 间衔接 → `docs/workflow.md`
- 参考仓库调研笔记（改写 skill 时先读对应小节） → `docs/research.md`
- 新增/修改 skill 的格式规范 → `CONTRIBUTING.md`
- frontmatter 校验脚本 → `scripts/check-frontmatter.mjs`

## 硬规则

- **每个 skill 的 `name` 必须与目录名一致**，kebab-case。
- **正文中文，术语保留英文**：design tree、frontier、tracer bullet、seam、ticket、spec、commit 等不翻译；skill 名、命令、路径、代码块永远英文。
- **模板内联**：SKILL.md 需要的模板用 `<xxx-template>` 标签写在文件内，不引用外部模板文件——单个 skill 目录要能被独立复制安装。
- **单文件自足**：一个 SKILL.md 讲清一件事，skill 之间用"调用 `xxx` skill"衔接，不复制别的 skill 的内容。
- 提交前跑 `node scripts/check-frontmatter.mjs`，失败必须修复。

## 写作风格

- 正文是**写给 agent 的流程指令**，不是给人看的文档：步骤化、有"何时算完成"、把"找 facts"留给自己、"做 decisions"交给用户。
- 模板里的占位符用 `<尖括号>`；给用户的示例要能直接照抄。
- 修改已有 skill 时保持其原有结构，只改需要改的部分。
