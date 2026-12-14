import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = join(root, ".test-dist");
const tsc = join(root, "node_modules", "typescript", "bin", "tsc");

rmSync(outputDirectory, { recursive: true, force: true });

const compile = spawnSync(
  process.execPath,
  [
    tsc,
    "lib/imageConversion.ts",
    "lib/music.ts",
    "lib/schema.ts",
    "tests/imageConversion.test.ts",
    "tests/music.test.ts",
    "tests/schema.test.ts",
    "--outDir",
    ".test-dist",
    "--module",
    "commonjs",
    "--target",
    "ES2022",
    "--moduleResolution",
    "node",
    "--lib",
    "ES2022,DOM",
    "--skipLibCheck",
    "--esModuleInterop",
  ],
  { cwd: root, stdio: "inherit" }
);

if (compile.status !== 0) {
  process.exit(compile.status ?? 1);
}

const tests = spawnSync(
  process.execPath,
  [
    "--test",
    ".test-dist/tests/imageConversion.test.js",
    ".test-dist/tests/music.test.js",
    ".test-dist/tests/schema.test.js",
  ],
  { cwd: root, stdio: "inherit" }
);

rmSync(outputDirectory, { recursive: true, force: true });
process.exit(tests.status ?? 1);
