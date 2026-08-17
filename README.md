# Jianmu

Jianmu is a Web knowledge-base prototype inspired by Obsidian.

The first phase is UI-first and uses mock data, but the UI does not import mock data directly:

```text
UI -> Zustand Store -> Vault Service -> Vault Repository -> Mock Data
```

Later the repository can be replaced with a REST implementation:

```text
UI -> Zustand Store -> Vault Service -> REST API -> Django -> PostgreSQL
```

## Current Scope

- Obsidian-style application shell
- Activity bar and file explorer
- Workspace tabs
- Tiptap rich text editor
- Right metadata panel with properties, outgoing links, and backlinks
- Search UI
- Sigma.js / Graphology graph view
- Settings modal
- Dark and light theme
- Basic context menu
- Collapsible and resizable side panels

## Commands

```bash
docker compose up --build jm-web
docker compose exec jm-web npm run typecheck
```
