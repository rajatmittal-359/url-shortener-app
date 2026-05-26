const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const OUTPUT = "important-project-code.txt";

// Only useful dev files
const ALLOWED_EXTENSIONS = [
  ".js",
  ".jsx",
  ".css",
  ".md",
  ".html",
];

// Ignore junk folders/files
const IGNORE_FOLDERS = [
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
  ".vercel",
];

const IGNORE_FILES = [
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
];

let result = "";

function shouldIgnore(fullPath) {
  return (
    IGNORE_FOLDERS.some((folder) => fullPath.includes(folder)) ||
    IGNORE_FILES.some((file) => fullPath.endsWith(file))
  );
}

function isAllowed(file) {
  return ALLOWED_EXTENSIONS.includes(path.extname(file));
}

function walk(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);

    if (shouldIgnore(fullPath)) continue;

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walk(fullPath);
    } else if (isAllowed(file)) {
      const relativePath = path.relative(ROOT, fullPath);

      const content = fs.readFileSync(fullPath, "utf8");

      result += `\n\n${"=".repeat(100)}\n`;
      result += `FILE: ${relativePath}\n`;
      result += `${"=".repeat(100)}\n\n`;
      result += content;
      result += "\n";
    }
  }
}

walk(ROOT);

fs.writeFileSync(OUTPUT, result);

console.log(`\n✅ Important code exported to: ${OUTPUT}\n`);