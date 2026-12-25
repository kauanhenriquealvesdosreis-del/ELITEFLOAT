# ELITEFLOAT

Marketplace independente de itens de CS2 (projeto em desenvolvimento).

## Estado real atual

- **Frontend estático (scaffold/demo):** `frontend/` (Vite + TypeScript). Catálogo/filtros/simulador de taxa 95/5 com dados de demonstração local (sem integração real).
- **Backend core (scaffold):** `backend/` (Node + TypeScript + Express). Endpoints de health e marketplace DEMO, cálculo de taxa 95/5 e fundação de ledger (in-memory) com testes.
- **Infra (scaffold):** `infra/compose.yml` (API + Postgres) e `backend/Dockerfile`.
- **Pendentes (não implementados):** Steam OpenID/inventário/trade reais, pagamentos reais, persistência DB/migrations, auth/RBAC/MFA, antifraude operacional, admin real.
- **Fonte de verdade:** [`AGENTS.md`](./AGENTS.md).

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

Endpoints demo:
- `GET /api/health`
- `GET /api/marketplace/listings`
- `GET /api/marketplace/listings/:id`
- `GET /api/marketplace/fee?grossCents=10000`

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