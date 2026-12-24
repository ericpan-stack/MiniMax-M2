# AgentStore

A standalone, dependency-free MVP for discovering AI agents. It includes a searchable catalog, category filters, agent detail views, and a simulated demo chat.

## Run locally

From this directory:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`.

## Validate

From the repository root:

```bash
node --test agent-store/catalog.test.mjs
node --check agent-store/app.mjs
node --check agent-store/catalog.mjs
```

## Scope

The catalog lives in `catalog.mjs`. Chat responses are simulated in the browser; the MVP has no backend, authentication, payments, or external API calls.
