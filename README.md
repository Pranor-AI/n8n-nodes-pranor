# n8n-nodes-pranor

Use the AI models on **your own [Pranor Star](https://pranor.ai) server** inside n8n workflows. Pranor Star turns your PC, office computer or GPU server into a private AI server; this node lets n8n ask it questions.

[n8n](https://n8n.io/) is a workflow automation platform. Install this community node to add the **Pranor Star** node.

## Installation

Follow n8n's [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/): **Settings → Community Nodes → Install**, enter `n8n-nodes-pranor`.

## Credentials

Create a **Pranor Star API** credential:

| Field | Value |
|---|---|
| **Base URL** | The address of your server's OpenAI-style API, ending in `/v1` (see "Which address?" below). |
| **API Key** | A key made on your server: Pranor Star → Sharing & People → Create key. |

The credential test calls `GET /models`.

### Which address?

| Where n8n runs | Key made for | Base URL |
|---|---|---|
| Same computer as Pranor Star | Local network | `http://127.0.0.1:7444/v1` (your server shows the exact address when you create the key) |
| n8n Cloud or another network | Internet through PranorAI | the address shown on PranorAI's "Your server as an API" page, ending `/star-api/v1` |
| n8n Cloud or another network | Internet through your Cloudflare tunnel | `https://<your tunnel address>/v1` |

n8n Cloud cannot reach a server on your home network directly; use one of the two internet options. Requests sent through PranorAI pass through PranorAI's servers on the way to yours. They are encrypted while they wait, deleted after delivery and not used for training, but they are **not end-to-end encrypted**. If PranorAI must never see them, use your own Cloudflare tunnel or the local network.

## Operations

- **Ask a Model**: send a prompt (and optional instructions) to a model on your server and get its answer. Optional model name; empty uses the server's default.
- **List Models**: the models your server can answer with.

## Example workflow

1. **Manual Trigger** (or Webhook, Schedule, a new email, a new row...).
2. **Pranor Star → Ask a Model**, Prompt: `Summarise this text: {{ $json.text }}`.
3. Use `{{ $json.choices[0].message.content }}` from the result in the next step (send an email, write a row, post a message).

If your server is off or busy, the step fails with a code such as `STAR-API-OFFLINE`; use n8n's **Retry On Fail** setting.

## Compatibility

Tested with n8n 2.x. Works with any n8n that supports community nodes (n8n nodes API version 1).

## Without this node

n8n's built-in **OpenAI** credential and **OpenAI Chat Model** also work: set the credential's Base URL to the same address.

## Resources

- [Pranor Star API addresses and examples](https://github.com/Pranor-AI/n8n-nodes-pranor/blob/main/docs/ADDRESSES.md)
- [PranorAI](https://pranor.ai)
- Issues: <https://github.com/Pranor-AI/n8n-nodes-pranor/issues>

## Releasing (maintainers)

Versions are published only by GitHub Actions (`.github/workflows/publish.yml`) with an npm provenance statement, when a tag such as `0.1.1` is pushed. The very first release uses a temporary npm token stored as the GitHub secret `NPM_TOKEN` (npm lets you set up Trusted publishing only once the package exists). Right after it: set npm **Trusted publishing** to this repository and `publish.yml`, delete the `NPM_TOKEN` secret, revoke the token on npm, and remove the `NODE_AUTH_TOKEN` line from `publish.yml`.

## Licence and trademark

[MIT](LICENSE). "Pranor", "Pranor Star" and the logo are trademarks of PranorAI; the licence does not grant trademark rights.
