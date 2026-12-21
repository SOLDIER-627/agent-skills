---
name: handoff
description: 把当前会话压缩成一份交接文档，让另一个全新会话/agent 能无缝接手继续。当用户说"交接/handoff/换会话/存个进度"时使用。
argument-hint: "下一个会话要用来做什么？（可选）"
disable-model-invocation: true
---

# Handoff：交接

把当前会话总结成交接文档，让一个全新的 agent 能接着干。写到用户 OS 的临时目录（`%TEMP%` / `$TMPDIR` / `/tmp`），**不写进工作区**——它是一次性物料，不是工件。

## 要求

- **文档开头写明写下的日期与时间**，并告诉下一个 agent：文中的每个论断在当时为真，但可能已经过时——分支、PR、issue、构建状态，动手前先核对，再照办。
- 含一节 **"建议 skills"**：点名下一个 agent 应该调用哪些 skill（本仓库的：`to-tickets`、`implement`、`tdd`、`code-review`、`create-verification-skill`、`retro` 等）。
- **引用，不复制**：已沉淀进其他工件的内容（spec、plan、ADR、issue、commit、diff、ticket 文件）一律用路径或 URL 引用，绝不复述。
- **脱敏**：API key、密码、个人身份信息等敏感内容全部移除。
- 用户传了参数 → 参数是对下一会话用途的描述，文档围绕它裁剪（无关内容果断丢弃，相关的多花笔墨）。

## 文档骨架

<handoff-template>

# 交接：<一句话概括当前工作>

> 写于 <日期时间>。所有论断当时为真，动手前先核对状态。

## 现在在哪

当前分支/PR/commit、正在做什么、刚做完什么。

## 接下来做什么

下一步动作，按优先级排列。（若用户指定了下一会话的用途，围绕它写。）

## 关键上下文

没沉淀进工件的、只在会话里的知识：踩过的坑、用户口头给过的偏好、未写入文档的约束。

## 工件索引

spec/ticket/issue/plan 的路径或 URL 清单，各一句话说明。

## 建议 skills

下一个会话应调用的 skill 及顺序，例如：`to-tickets` → `implement` → `code-review`。

</handoff-template>

写完把**文件完整路径**告诉用户，让他在新会话里把这份文件喂给下一个 agent。
