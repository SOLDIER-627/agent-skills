---
name: create-verification-skill
description: 为当前项目生成一个项目专属的验证 skill：像真实用户一样驱动应用、留下可复查的证据。任何语言、框架、平台都适用。当用户说"给这个项目建个验证skill/create-verification-skill"，或项目还没有一套能证明 UI/CLI/服务行为的脚本化方法时使用。
disable-model-invocation: true
---

# Create a Verification Skill

每个正经项目都需要一套**脚本化的方法驱动真实应用并证明行为**：把它启动起来、像用户一样走一遍某个功能、留下证据。本 skill 把这套方法生成一个**项目本地 skill**，输出到该项目所用 agent 的 skills 目录（跑过 `/setup` 就用它记录的位置；默认 `.claude/skills/verify-<app>/`；其他 agent 换成对应目录，如 `.pi/agent/skills/`、`.cursor/skills/`）。

生成物的读者是**下一个 agent**，不是人：它会被一个从没见过这个应用的 agent 在任务中途冷启动读取。

## 1. 访谈仓库，而不是访谈用户

以下问题全部从代码库找答案，只问仓库里查不到的：

- **Surface**：用户实际触碰的是什么？Web UI、CLI/TUI、桌面应用、API、移动端、库？一个仓库可能有多个，选定主要的，记下其余的。
- **Run**：应用在本地怎么启动？优先用仓库自己文档化的命令（package scripts、Makefile、README 快速开始）。记下端口、环境变量、种子数据、鉴权。
- **Drive**：agent 如何以编程方式驱动它？优先复用已有设施——Playwright/Cypress 用例、expect 脚本、PTY 辅助、可 curl 的端点、调试端口。没有再选通用方案：Web/Electron 用浏览器 CDP，CLI/TUI 用 tmux/PTY，服务用纯 HTTP。
- **Observe**：能捕获什么证据？截图、终端回显、响应体、日志、退出码、数据库状态。
- **Isolate**：两个实例能否并存（端口、数据目录、profile）？不能就在生成的 skill 里写明：拒绝共用实例双开，好过弄脏用户的会话。

检出本身跑不起来就先修好（或精确报告）再生成；对跑不动的底座写出来的 skill，教的是错的步骤。若有无关的缺失资产卡住启动（API 从不服务的静态目录、示例配置），生成的 skill 可以创建它，明确标注为验证脚手架，并在 cleanup 里移除。

## 2. 生成 skill

写 `verify-<app>/SKILL.md`，带 YAML frontmatter（`name: verify-<app>` 和说明应用、surface、何时使用的 `description`——没有 frontmatter 的 skill 不会被注册），包含以下各节，每节都落在访谈实际发现的东西上（**不留占位符**）：

- **Launch**：启动应用做验证的确切命令，以及怎么判断它就绪（某条日志、某个提示符）。必须能从空数据目录启动到可用状态，含迁移和种子数据。就绪指**可用**，不只是进程应答——数据库健康检查通过时其初始化脚本可能还在跑。含 teardown。短命 CLI/TUI 没有要常驻的服务：launch 指一次性构建（或装依赖），每次驱动在各自隔离的 PTY/tmux 会话里启动。
- **Doctor**：一个只读检查回答"这个实例值得驱动吗"——进程在、版本/构建对、端口归属、鉴权有效。任何异常 agent 都先跑它。
- **Drive**：驱动方案的真实配方，用本仓库真实的 selector/命令，不是示例。优先稳定句柄（ARIA 标签、data 属性、提示字符串、路由路径），不靠坐标和 tab 顺序。
- **Evidence**：取证时捕获什么、放哪里。写明证明标准：走真实用户路径，不走内部 setter 或测试专用端点；捕获动作和结果状态，不只截最终画面；副作用（写入的文件、插入的行、发出的消息）与可见结果一起验证；只在生产边界已隔离外部系统的地方用 mock。安全路径是 dry-run 或测试模式时，用观察（文件、网络、git refs）验证它究竟跳过了什么，不信名字：有些 dry-run 照样碰网络、开浏览器。
- **Cleanup**：怎么拆掉本次运行创建的实例。永远不按进程名杀，只杀自己启动的。清理实例和临时状态，**永不清理证据**：证据工件在 skill 指定的位置躲过 teardown。
- **Helpers**：skill 附带的脚本必须可执行，且调用方式写在正文里。要读者反推用法的不是 helper。

## 3. 播种 feature map

创建 `verify-<app>/features/README.md` 索引 + 每个用户可感知功能一个文件（从路由、命令、菜单、文档里挑最重要的 3-5 个起步）。每个文件从用户视角回答四个 H2：这是什么功能（`Sub-features`）、用户怎么到达它（`How to get to it (user POV)`）、用 harness 怎么驱动它（`Driving it with <harness>`）、坑在哪（`Gotchas`）。种子数据缺某条用户旅程需要的前置时，如实报告失败并把原因写进该功能的 `Gotchas`，**绝不为了通过而放水改旅程**。这份 map 是该项目维护的验证事实源：map 列了多个入口而证明只走了方便的那一个，证明就不完整。

## 4. 亲手证明，再交付

把它自己的指令端到端跑一遍：launch → doctor → 驱动**一个**已 map 的功能（一个就够，map 存在的意义就是后续覆盖其余）→ 取证 → cleanup。cleanup 之后确认证据还躺在指定位置——吃掉证据的 cleanup 判失败。坏了就修，且每次失败迭代后都跑一遍生成的 cleanup，别让失败的尝试搁浅进程和端口。**从没被执行过的生成 skill 是草稿，不是交付物。** 若在替身环境里验证（用容器替代真实 VM、用本地栈替代远端），列出替身做过而真实目标不会做的每一步——这些步骤在被真实目标覆盖前算未验证。

## 5. 交付后

告诉用户：feature map 会随应用演化而过时，做完大改动后重读本 skill 或手动补 map 中受影响的功能文件；应用新增用户可感知功能时同步加文件。
