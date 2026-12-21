---
name: to-spec
description: 把当前会话已经聊过的内容综合成一份 spec 并归档发布。不做访谈、不再提问，纯综合。当用户说"把刚才聊的归档成spec/to-spec/存个spec"时使用。
disable-model-invocation: true
---

# To Spec：归档当前会话

把当前会话上下文与代码库理解综合成一份 spec。**不要访谈用户**——只综合已经知道的东西。对话里还没聊清楚的，写进"开放问题"，不要现在补问。

Issue tracker 的约定应由 `/setup` 写入 `docs/agents/dev-workflow.md`。若没有，提示用户先跑 `/setup`；或征得同意后用默认值（本地 markdown：spec 存 `docs/specs/`）。

## 流程

1. **回顾会话**：从当前对话中提取问题、方案与已做的决定。对话里没有的事实不发明——代码库现状去代码库查，包括术语（有 `GLOSSARY.md` 就用它的词汇）和相关的 ADR。

2. **确认测试 seams**：草拟要测试这个功能的 seams。优先复用已有 seams，用能用的最高层 seam；需要新 seam 时在最高可用点提出。**和用户确认这些 seams 符合预期**——这是唯一允许确认的一步。

3. **写 spec 并发布**：用下面的模板写好后，发布到 tracker：
   - **本地 markdown** → `docs/specs/<slug>.md`，并告知用户路径
   - **GitHub Issues** → `gh issue create`，标题 `[Spec] <需求名>`，打上 `ready-for-agent` 标签

## Spec 模板

<spec-template>

## 问题陈述

用户视角：用户面临的问题是什么。

## 方案

用户视角：问题如何被解决。

## 用户故事

一个**长**的编号列表，格式：

1. 作为 <角色>，我希望 <能力>，以便 <价值>

要覆盖功能的各个方面，宁多勿漏。

## 实现决策

已定的实现决策清单：要建/改的模块及其接口、技术澄清、架构决策、schema 变更、API 契约、关键交互。

**不写具体文件路径和代码片段**——它们很快过期。例外：prototype 产出的片段若比文字更精确地编码了一个决策（状态机、reducer、schema、类型形状），内联到对应决策处并注明来自 prototype，只留决策密集的部分。

## 测试决策

- 什么算好测试（只测外部行为，不测实现细节）
- 哪些模块会测、在哪些 seams 上测
- 仓库里可参考的同类测试

## Out of Scope

明确不在本次范围内的事。

## 进一步说明

其余值得留下的记录（含对话中未决的开放问题）。

</spec-template>

## 衔接

- spec 发布后 → 建议运行 `/to-tickets` 拆成带依赖关系的 ticket。
- 需求是交互式设计出来的（方案要对比、验收要新定）→ 用 `requirements-design`，不要用本 skill。
