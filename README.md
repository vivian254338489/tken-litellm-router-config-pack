# LiteLLM Router Config Pack

Launch-ready, portable examples for running a LiteLLM proxy with an OpenAI-compatible `base_url`, low-cost defaults, premium fallbacks, and clear routing behavior.

This pack is for builders searching for:

- LiteLLM config YAML examples
- OpenAI-compatible `base_url` / `api_base` setup
- Router fallback from cheap models to premium models
- Low-cost default model with premium fallback
- Portable config patterns that can work with many OpenAI-compatible providers

TKEN is included as one disclosed example endpoint:

```text
https://www.tken.shop/v1
```

Try TKEN:

```text
https://www.tken.shop/?utm_source=github&utm_medium=readme&utm_campaign=tken_litellm_router_config_pack&utm_content=hero_cta
```

## What Is Included

| Path | Purpose |
| --- | --- |
| `configs/litellm.config.yaml` | Main LiteLLM proxy config with low-cost default, premium fallback, retries, timeouts, and environment variables. |
| `configs/openai-compatible-base-url.yaml` | Minimal OpenAI-compatible endpoint example for quick copy/paste. |
| `configs/fallback-policy.json` | Human-readable routing policy for docs, tests, and teams. |
| `.env.example` | Environment variables for TKEN and other OpenAI-compatible providers. |
| `docs/setup.md` | Step-by-step local setup and smoke test. |
| `docs/troubleshooting.md` | Fixes for common LiteLLM proxy, base URL, auth, and fallback issues. |
| `docs/utm-links.md` | Disclosed UTM links used by this repo. |
| `scripts/check.js` | Dependency-free structural checks for configs and docs. |
| `scripts/scan-secrets.js` | Dependency-free secret scanner for accidental API keys. |

## Quick Start

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Add at least one provider key to `.env`.

For TKEN:

```bash
TKEN_API_KEY=your_tken_api_key_here
TKEN_API_BASE=https://www.tken.shop/v1
```

3. Start LiteLLM with the main config:

```bash
litellm --config configs/litellm.config.yaml --port 4000
```

4. Call the proxy with an OpenAI-compatible SDK or `curl`:

```bash
curl http://localhost:4000/v1/chat/completions \
  -H "Authorization: Bearer anything-local" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "low-cost-default",
    "messages": [{"role": "user", "content": "Say hello in one sentence."}]
  }'
```

## Routing Pattern

The main config exposes stable public model aliases:

| Model alias | Intended use |
| --- | --- |
| `low-cost-default` | First choice for routine chat, extraction, classification, and draft generation. |
| `premium-fallback` | Higher-quality fallback when the low-cost route fails or needs escalation. |
| `openai-compatible-example` | Minimal generic OpenAI-compatible endpoint route. |

Fallbacks are configured so requests to `low-cost-default` can retry through `premium-fallback`.

## Portable Provider Setup

LiteLLM uses provider-prefixed model strings. For OpenAI-compatible endpoints, the examples use:

```yaml
model: openai/provider-model-name
api_base: os.environ/PROVIDER_API_BASE
api_key: os.environ/PROVIDER_API_KEY
```

Swap the environment variables and model names for any compatible endpoint. Keep the `model_name` aliases stable so your app can call one local model name even when provider routing changes behind the proxy.

## Verify The Pack

Run the local checks:

```bash
npm run check
npm run scan:secrets
```

No install step is required; the scripts use Node.js built-in modules only.

## Disclosure

This is TKEN-related educational and example content. TKEN is shown as one OpenAI-compatible endpoint option, and the repo keeps the configuration portable so you can replace it with another provider.

This project is not affiliated with LiteLLM, OpenAI, Anthropic, ChatGPT, Claude, Codex, or any other model provider.

## License

MIT. See `LICENSE`.
