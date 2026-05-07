import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirs = new Set([".git", "node_modules", "dist", "build", ".next", "coverage"]);
const ignoredFiles = new Set(["package-lock.json"]);

const secretPatterns = [
  {
    name: "OpenAI-style API key",
    pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/g
  },
  {
    name: "GitHub token",
    pattern: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/g
  },
  {
    name: "JWT",
    pattern: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g
  },
  {
    name: "Assigned secret value",
    pattern: /\b(?:API_KEY|TOKEN|SECRET|PASSWORD)\s*=\s*(?!(?:replace_me|your_|example|anything-local|dummy|test)[^\s#]*)[^\s#]{12,}/gi
  }
];

const findings = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && ignoredDirs.has(entry.name)) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (!entry.isFile() || ignoredFiles.has(entry.name)) {
      continue;
    }

    const relativePath = path.relative(root, fullPath).replaceAll("\\", "/");
    const size = statSync(fullPath).size;
    if (size > 1024 * 1024) {
      continue;
    }

    const content = readFileSync(fullPath, "utf8");
    const lines = content.split(/\r?\n/);

    for (const { name, pattern } of secretPatterns) {
      pattern.lastIndex = 0;
      let match;
      while ((match = pattern.exec(content)) !== null) {
        const lineNumber = content.slice(0, match.index).split(/\r?\n/).length;
        const line = lines[lineNumber - 1]?.trim() ?? "";
        findings.push(`${relativePath}:${lineNumber} ${name}: ${line}`);
      }
    }
  }
}

walk(root);

if (findings.length > 0) {
  console.error("Potential secrets found:");
  for (const finding of findings) {
    console.error(`- ${finding}`);
  }
  process.exit(1);
}

console.log("Secret scan passed.");
