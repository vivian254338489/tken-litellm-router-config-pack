import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const requiredFiles = [
  "README.md",
  "LICENSE",
  ".env.example",
  "configs/litellm.config.yaml",
  "configs/openai-compatible-base-url.yaml",
  "configs/fallback-policy.json",
  "docs/setup.md",
  "docs/troubleshooting.md",
  "docs/utm-links.md",
  "scripts/check.js",
  "scripts/scan-secrets.js"
];

const requiredReadmePhrases = [
  "LiteLLM",
  "OpenAI-compatible",
  "base_url",
  "low-cost",
  "premium fallback",
  "https://www.tken.shop/v1",
  "utm_source=github",
  "not affiliated"
];

const requiredConfigPhrases = [
  "model_list:",
  "low-cost-default",
  "premium-fallback",
  "api_base: os.environ/",
  "router_settings:",
  "fallbacks:",
  "context_window_fallbacks:"
];

const errors = [];

for (const file of requiredFiles) {
  if (!existsSync(path.join(root, file))) {
    errors.push(`Missing required file: ${file}`);
  }
}

const read = (file) => readFileSync(path.join(root, file), "utf8");

if (existsSync(path.join(root, "README.md"))) {
  const readme = read("README.md");
  for (const phrase of requiredReadmePhrases) {
    if (!readme.includes(phrase)) {
      errors.push(`README.md missing phrase: ${phrase}`);
    }
  }
}

if (existsSync(path.join(root, "configs/litellm.config.yaml"))) {
  const config = read("configs/litellm.config.yaml");
  for (const phrase of requiredConfigPhrases) {
    if (!config.includes(phrase)) {
      errors.push(`configs/litellm.config.yaml missing phrase: ${phrase}`);
    }
  }
}

if (existsSync(path.join(root, "configs/fallback-policy.json"))) {
  try {
    const policy = JSON.parse(read("configs/fallback-policy.json"));
    if (!policy.public_model_aliases?.["low-cost-default"]?.fallbacks?.includes("premium-fallback")) {
      errors.push("fallback-policy.json must map low-cost-default to premium-fallback.");
    }
  } catch (error) {
    errors.push(`fallback-policy.json is invalid JSON: ${error.message}`);
  }
}

if (existsSync(path.join(root, ".env.example"))) {
  const envExample = read(".env.example");
  const placeholders = [
    "LOW_COST_API_KEY=replace_me_low_cost_key",
    "PREMIUM_API_KEY=replace_me_premium_key",
    "TKEN_API_KEY=replace_me_tken_key"
  ];
  for (const placeholder of placeholders) {
    if (!envExample.includes(placeholder)) {
      errors.push(`.env.example missing safe placeholder: ${placeholder}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Config pack check failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Config pack check passed.");
