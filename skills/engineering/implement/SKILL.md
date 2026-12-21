---
name: implement
description: 按 spec 或 ticket 实现一块工作：TDD 驱动、定期跑检查、完成后自评审。当用户说"开始实现/implement/领一个ticket做"时使用。
disable-model-invocation: true
---

# Implement：实现一个 ticket

按用户给的 spec 或 ticket 实现工作。

## 规则

1. **一次只做一个 ticket。** 用户传了 ticket 引用就先取回（连同它的 spec，若有），开工前陈述它的标题；引用有歧义就问。一个 ticket 的体量就该在一个 context window 内完成——做完一个，handoff 或继续领下一个。

2. **用 TDD 实现**：调用 `tdd` skill，在**事先确认过的 seams** 上写测试。seams 未确认就先和用户对一遍，再动笔。

3. **定期检查，别攒到最后**：
   - 类型检查（typecheck）经常跑
   - 当前相关的单个测试文件经常跑
   - **完整测试套件在收尾时跑一次**

4. **收尾**：
   - 把工作 commit 到当前分支
   - 调用 `code-review` 评审本次会话产生的所有 commit，修复项追加 commit
   - 有多个 ticket 且刚完成一个 → 提醒用户按 frontier（无阻塞者）领取下一个；上下文吃紧就先 `/handoff`

## 衔接

- 实现中发现 spec 或拆分本身有问题 → 停下来和用户说，别硬编；必要时回到 `/to-tickets` 重新拆。
- 要验证"整个应用像用户期望的那样工作"，光测试不够 → 用 `/create-verification-skill` 生成的项目验证 skill 驱动真实应用取证。
