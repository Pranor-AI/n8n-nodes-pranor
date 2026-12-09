# Pranor Star API

A computer running Pranor Star answers requests in the OpenAI format, the Anthropic format and over MCP, using models on that computer. To use it you need your own Pranor Star server (or one whose owner gave you a key).

## Get a key

On the server: **Sharing & People → Create key**. Choose what will use it (OpenAI-compatible, Anthropic-compatible or MCP) and where it may be used from.

Command line: `pranor-star apikey create "my app" --route lan,relay,cloudflare`

## Addresses

| Route | Root address |
|---|---|
| On the server computer | `http://127.0.0.1:7444` |
| Same network | `https://<server>:7443` (own certificate) |
| PranorAI relay | `https://<PranorAI API>/star-api` |
| Your Cloudflare tunnel | `https://<your tunnel name>` |

| Client setting | Value |
|---|---|
| OpenAI base URL | root + `/v1` |
| Anthropic base URL | root |
| MCP server URL | root + `/mcp` |
| API key | the key, as `Authorization: Bearer` (Anthropic clients: `x-api-key`) |

Official n8n node: [n8n-nodes-pranor](../README.md).

## Limits

Text and tool calls only: pictures and documents are refused. Whether a model calls a tool well depends on the model; small local models are less reliable than large hosted ones. No speed or capacity figure is promised: it depends on your hardware. Embeddings work on local routes only, when the server owner switches them on.

## When the server is off

| Route | What your program sees |
|---|---|
| PranorAI relay | HTTP 503, code `STAR-API-OFFLINE` |
| Cloudflare tunnel | Cloudflare's own error page (HTTP 502 or 530) |
| Local network | Connection refused or time-out |

Treat all three as "server not reachable" and retry later.
