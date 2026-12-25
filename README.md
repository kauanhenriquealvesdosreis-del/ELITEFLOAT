# ELITEFLOAT

Marketplace independente de itens de CS2 (projeto em desenvolvimento).

## Estado real atual

- **Frontend estático (scaffold/demo):** `frontend/` (Vite + TypeScript). Catálogo/filtros/simulador de taxa 95/5 com dados de demonstração local (sem integração real).
- **Configuração no site (sem .env):** página **Configurações** salva a URL da API no `localStorage` e conecta o frontend ao backend online quando disponível.
- **Backend core (scaffold online):** `backend/` (Node + TypeScript + Express). Health, marketplace DEMO, cálculo de taxa 95/5, intents demo (in-memory) e SSE (`/api/events`) para atualizações em tempo real.
- **Infra (scaffold):** `infra/compose.yml` (API + Postgres) e `backend/Dockerfile`.
- **Pendentes (não implementados):** Steam OpenID/inventário/trade reais, pagamentos reais, persistência DB/migrations, auth/RBAC/MFA, antifraude operacional, admin real.
- **Fonte de verdade:** [`AGENTS.md`](./AGENTS.md).

## Como ficar online (real)

1. Publique o frontend no GitHub Pages (workflow já incluído).
2. Hospede o `backend/` em um servidor com HTTPS (Docker/VPS/Render/Fly/Railway). O backend já tem CORS configurável e permite `*.github.io` por padrão (`CORS_ALLOW_GITHUB_PAGES=true`).
3. Abra o site publicado → **Configurações** → cole a URL da API → **Salvar/Testar conexão**. Sem rebuild, sem `.env`.

> GitHub Pages é estático: ele não executa o backend. O "online" real entre usuários depende do backend hospedado.

## Frontend

```bash
cd frontend
npm install
npm run build   # typecheck + build
npm run dev
```

## Backend

```bash
cd backend
npm install
npm run test    # testes de fee/ledger
npm run build
npm run dev     # http://localhost:4000/api/health
```

Endpoints:
- `GET /api/health`
- `GET /api/marketplace/listings`
- `GET /api/marketplace/listings/:id`
- `GET /api/marketplace/fee?grossCents=10000`
- `GET/POST /api/marketplace/intents` (demo in-memory)
- `GET /api/events` (SSE) / `GET /api/events/status`

## Docker (scaffold)

```bash
cd infra
copy .env.example .env   # ajustar localmente; não commitar
docker compose up --build
```

## Publicação frontend (GitHub Pages)

- Workflow: `.github/workflows/pages.yml` (build `frontend/` -> deploy `frontend/dist`).
- Ativar em: Settings > Pages > Source: GitHub Actions.

## Aviso

Nenhum item/fluxo financeiro/Steam exibido é real. Não há segredos no repositório. Integrações externas exigem credenciais e backend completo.