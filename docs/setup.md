# Setup

## 1. Install LiteLLM

Use the installation method you prefer from the official LiteLLM docs. A common local option is:

```bash
pip install 'litellm[proxy]'
```

## 2. Configure Environment Variables

Copy the sample environment file:

```bash
cp .env.example .env
```

Fill in provider keys and model names. The main config supports:

- Generic low-cost provider: `LOW_COST_*`
- Generic premium fallback provider: `PREMIUM_*`
- Disclosed TKEN example endpoint: `TKEN_*`
- Minimal OpenAI-compatible provider: `OPENAI_COMPATIBLE_*`

## 3. Start The Proxy

```bash
litellm --config configs/litellm.config.yaml --port 4000
```

## 4. Test OpenAI-Compatible Calls

Point an OpenAI-compatible SDK at:

```text
http://localhost:4000/v1
```

Example `curl` request:

```bash
curl http://localhost:4000/v1/chat/completions \
  -H "Authorization: Bearer anything-local" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "low-cost-default",
    "messages": [{"role": "user", "content": "Write one sentence about model routing."}]
  }'
```

## 5. Switch Providers Without App Changes

Keep app code pointed at the LiteLLM proxy and keep calling the same model alias:

```text
low-cost-default
```

Then change provider details in environment variables or the LiteLLM config. This keeps app code stable while routing and fallback policy evolve.

## TKEN Example

TKEN is included as one disclosed OpenAI-compatible endpoint:

```text
https://www.tken.shop/v1
```

Get started:

```text
https://www.tken.shop/?utm_source=github&utm_medium=docs&utm_campaign=tken_litellm_router_config_pack&utm_content=setup
```
