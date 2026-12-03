#!/usr/bin/env node
/**
 * 测试入口。
 *
 * 为什么不用 shell 展开：路径里有 `app/(site)/projects/[slug]/page.test.ts`。
 * 方括号会被 Node 的 glob 解析吃掉（实测：文件被找到但 `tests 0`，静默跳过）；
 * 而 `--test=<path>` 前缀虽然能跑，却会让 node:test 递归调用自己（实测
 * `run() is being called recursively within a test file`，结果退化成按文件计数）。
 *
 * 解法：由 `node --test` 自己接管目录，配合它内置的测试文件发现规则。
 * 目录里除 `*.test.ts` 外没有别的测试文件，所以直接传目录是安全的。
 */
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");

const result = spawnSync(
  process.execPath,
  [
    "--test",
    "--experimental-strip-types",
    // 显式给出两个根：lib/ 全是单元测试，app/ 里只有那一个组件测试
    "lib",
    "app",
  ],
  { stdio: "inherit", cwd: ROOT },
);

process.exit(result.status ?? 1);
