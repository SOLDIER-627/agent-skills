// 校验每个 SKILL.md 的 frontmatter：能被 yaml 严格解析，且 name/description 为非空字符串，
// name 与目录名一致。安装器（skills.sh）跳过坏 frontmatter 的 skill，这里先拦下来。
// 用法：node scripts/check-frontmatter.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

let parseDocument;
try {
  ({ parseDocument } = await import("yaml"));
} catch {
  console.error("缺少依赖：请先运行 npm install");
  process.exit(1);
}

const root = fileURLToPath(new URL("..", import.meta.url));

function* skillFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(path);
    else if (entry.name === "SKILL.md") yield path;
  }
}

const failures = [];

for (const file of skillFiles(join(root, "skills"))) {
  const where = relative(root, file);
  const match = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    failures.push(`${where}: 缺少 frontmatter 块`);
    continue;
  }
  const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
  if (doc.errors.length > 0) {
    failures.push(`${where}: ${doc.errors[0].message.split("\n")[0]}`);
    continue;
  }
  const data = doc.toJS();
  for (const key of ["name", "description"]) {
    if (typeof data?.[key] !== "string" || data[key].trim() === "") {
      failures.push(`${where}: 缺少 \`${key}\``);
    }
  }
  const dir = basename(dirname(file));
  if (data?.name && data.name !== dir) {
    failures.push(`${where}: name "${data.name}" 与目录名 "${dir}" 不一致`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  console.error(
    `\n${failures.length} 个 SKILL.md frontmatter 错误。含 ": " 或以 YAML 指示符开头的值要加引号。`,
  );
  process.exit(1);
}
console.log("所有 SKILL.md frontmatter 校验通过。");
