# CONTRIBUTING.md

## 添加一个新 skill

1. 选分类：`skills/requirements/`（需求规划）、`skills/engineering/`（实现验证）、`skills/process/`（会话治理）；不合适就开新分类目录并写 `README.md`。
2. 建目录 `skills/<分类>/<skill-name>/SKILL.md`，`<skill-name>` 用 kebab-case 英文，见名知义。
3. frontmatter 必填项：

   ```yaml
   ---
   name: <skill-name>          # 必须与目录名一致
   description: <一句话：干什么+何时触发>   # 含 ": " 或以特殊字符开头时加引号
   ---
   ```

   可选项：
   - `disable-model-invocation: true` —— 纯用户指令式 skill 加上（省 token），需要模型自动识别场景的不加
   - `argument-hint: "<参数说明>"` —— 用户可传参数的 skill 加上

4. 正文规范：
   - 中文为主，术语/skill 名/命令/路径/代码保留英文
   - 写给 agent 的流程指令：步骤化、给"何时算完成"、模板用 `<xxx-template>` 内联
   - 与其他 skill 的衔接写成"调用 `xxx` skill"或"建议运行 `/xxx`"
   - 单文件自足，不依赖目录外文件
5. 更新三处索引：分类 `README.md`、根 `README.md` 的总览表、`docs/workflow.md`（若影响工作流）。
6. 校验并提交：

   ```bash
   node scripts/check-frontmatter.mjs
   git commit
   ```

## 修改已有 skill

保持原结构，最小改动；改的是流程就同步检查 `docs/workflow.md` 的衔接描述是否仍然成立。

## 风格参照

正文风格、frontmatter 约定、模板写法参照 `docs/research.md` 里对 mattpocock/skills 的分析，或直接看 `skills/requirements/grilling/SKILL.md`。
