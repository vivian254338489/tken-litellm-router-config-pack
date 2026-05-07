# Troubleshooting

## `api_base` Or `base_url` Is Ignored

For LiteLLM config YAML, use `api_base` inside `litellm_params`:

```yaml
litellm_params:
  model: openai/your-model
  api_base: os.environ/OPENAI_COMPATIBLE_API_BASE
  api_key: os.environ/OPENAI_COMPATIBLE_API_KEY
```

For OpenAI SDK clients calling LiteLLM, set the client `base_url` to the proxy:

```text
http://localhost:4000/v1
```

## 401 Or Invalid API Key

Check that:

- The provider key is set in your shell or `.env` loader.
- The YAML references the same environment variable name.
- The key is for the upstream provider, not the local LiteLLM proxy.
- Your local request includes an `Authorization` header if your proxy configuration requires one.

## 404 Model Not Found

Check both names:

- `model_name` is the alias your app sends to LiteLLM.
- `litellm_params.model` is the upstream provider model string.

For OpenAI-compatible endpoints, the upstream model often uses this pattern:

```text
openai/provider-model-name
```

## Fallback Does Not Trigger

Check that `router_settings.fallbacks` maps the requested alias to one or more fallback aliases:

```yaml
router_settings:
  fallbacks:
    - low-cost-default:
        - premium-fallback
```

Also confirm the fallback model itself works when called directly.

## Context Window Failures

Use `context_window_fallbacks` when the premium model has a larger context window:

```yaml
router_settings:
  context_window_fallbacks:
    - low-cost-default:
        - premium-fallback
```

## Provider Rejects Extra Parameters

Some OpenAI-compatible providers reject unsupported request fields. The example config enables:

```yaml
litellm_settings:
  drop_params: true
```

If a provider still rejects a parameter, remove it in your app request or add provider-specific config.

## TKEN Endpoint Check

TKEN is shown as one disclosed example endpoint:

```text
https://www.tken.shop/v1
```

If TKEN requests fail, verify `TKEN_API_KEY`, `TKEN_API_BASE`, and the selected model names in `.env`.
