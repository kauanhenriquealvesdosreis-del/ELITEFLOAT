# AGENTS.md — EliteFloat (Manual Central de Engenharia)

> Documento central e permanente. Atualizar a cada mudança estrutural, integração, risco ou decisão.
> Última atualização: 2026-03-25 (inspeção + frontend scaffold + backend core).

## 1. Identificação e objetivo

- **Produto:** EliteFloat — marketplace independente de skins/itens negociáveis de CS2.
- **Repositório:** `https://github.com/kauanhenriquealvesdosreis-del/ELITEFLOAT.git` (`main`). Commit base: `fa3c64f`.
- **Objetivo:** estado REAL do projeto + arquitetura alvo + regras permanentes. Nada aqui descreve integração inexistente como pronta.

## 2. Estado real observado (atualizado)

```text
ELITEFLOAT/
├── .github/workflows/pages.yml        # build/deploy frontend (não executado)
├── frontend/                          # Vite+TS estático (demo UI)
│   ├── public/favicon.svg
│   ├── src/main.ts
│   ├── src/style.css
│   ├── index.html
│   ├── package.json / package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts (base './')
├── backend/                           # API Node+TS (core scaffold)
│   ├── src/main.ts                    # Express + helmet + cors + error handler
│   ├── src/shared/config.ts           # env validation (zod)
│   ├── src/shared/errors.ts
│   ├── src/modules/health/routes.ts   # GET /api/health
│   ├── src/modules/marketplace/catalog.ts  # DEMO listings (server-side)
│   ├── src/modules/marketplace/routes.ts   # listings + fee preview (DEMO)
│   ├── src/modules/wallet/fee.ts      # 95/5 fee calc (cents, half-up)
│   ├── src/modules/wallet/ledger.ts   # in-memory double-entry ledger (foundation)
│   ├── tests/fee.test.ts
│   ├── tests/ledger.test.ts
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json / package-lock.json
│   └── tsconfig.json
├── infra/
│   ├── compose.yml                    # api + postgres (sem portas DB expostas)
│   └── .env.example
├── .gitattributes
├── .gitignore
├── AGENTS.md
├── LICENSE
└── README.md
```

### Evidências
- Frontend: **IMPLEMENTADO (scaffold demo)**. Build/typecheck PASS. Configuração de API em runtime via UI/localStorage (sem `.env`), com fallback demo.
- Backend core: **IMPLEMENTADO (scaffold online)**. Endpoints: `/api`, `/api/health`, `/api/marketplace/listings`, `/api/marketplace/listings/:id`, `/api/marketplace/fee`, `/api/marketplace/intents` (demo in-memory), `/api/events` (SSE). Dados marketplace/intents = **DEMO** quando sem DB/auth real.
- Domínio financeiro core: **IMPLEMENTADO (fundação)** `fee.ts` + `ledger.ts` com testes PASS (10/10).
- DB/Postgres real, migrations, auth Steam real, pagamentos reais, trade real, antifraude operacional, admin real: **NÃO IMPLEMENTADOS**.
- Docker: **IMPLEMENTADO (scaffold)** (Dockerfile + compose). Não executado/validado em runtime nesta entrega.
- GitHub Pages workflow: **arquivo criado**, deploy **NÃO VERIFICADO**.

## 3. Produto (alvo)
Marketplace CS2 com Steam login/inventário, anúncios, compra/venda, carteira/ledger e rastreio. Comissão: **95% vendedor / 5% EliteFloat** (backend, histórico imutável por transação).

## 4. Arquitetura alvo (pendente além do scaffold)
- `backend/` evoluir para módulos: auth/users/steam/inventory/orders/trades/payments/wallet-db/withdrawals/disputes/antifraud/admin/audit + migrations Postgres.
- `frontend/` consumir API real (hoje demo local).
- `infra/` adicionar nginx/proxy, secrets, backup, observabilidade.
- `docs/` complementar quando necessário (SECURITY, STEAM_INTEGRATION, FINANCIAL_SYSTEM, OPERATIONS, DECISIONS).

## 5. Contratos críticos
- **Comissão:** `platform_fee = round_half_up(gross_cents * 500 / 10000)`; `seller_net = gross - fee - custos_explícitos`. Só backend é autoritativo.
- **Ledger:** append-only, double-entry balanceado, idempotency key, ACID (Postgres em produção). Correção por compensação.
- **Compra (alvo):** reserva -> pagamento confirmado (webhook assinado) -> trade/entrega verificada -> ledger libera vendedor -> completa.
- **Steam:** OpenID valida claimed_id/identity/return_to/nonce; sem senha/2FA/cookies. Inventário = snapshot com cache/rate-limit. Trade offers só com mecanismo autorizado.

## 6. Segurança / conformidade (obrigatório)
- Sem segredos no repo/frontend/logs/imagens. Env/secret store apenas.
- RBAC backend; MFA admin financeiro; auditoria.
- Validação input, CORS restrito, helmet, rate limit/idempotência (a ampliar), proteção IDOR/SSRF/XSS/SQLi/CSRF conforme superfície.
- Webhooks: assinatura+origem+dedupe+reconciliação.
- LGPD/termos/privacidade/retenção antes de operação real. Sem alegação de conformidade sem revisão humana.

## 7. Integrações externas (status)
| Integração | Status | Bloqueio |
|---|---|---|
| Steam OpenID | IMPLEMENTADO (backend) | verificação server-to-server + sessão demo in-memory; produção exige DB/secret store |
| Steam market priceoverview | IMPLEMENTADO (backend) | proxy público sem chave, cache 5 min; rate limit Steam |
| Steam inventory/Web API | PENDENTE | chave/limites/privacidade; CS2 730 |
| Steam Trade Offers | PENDENTE | credencial/mecanismo autorizado |
| Pagamentos | PENDENTE | provedor/credenciais |
| GitHub Pages | PARCIAL | workflow criado; deploy não verificado |
| Docker runtime | PARCIAL | arquivos criados; runtime não validado aqui |

## 8. Dev / validação
```bash
# frontend
cd frontend && npm install && npm run build
# backend
cd backend && npm install && npm run test && npm run build
cd backend && npm run dev   # http://localhost:4000/api/health
```

## 9. Regras permanentes para agentes
1. Inspecionar antes de alterar; não inventar.
2. Mudança mínima; preservar base funcional.
3. Frontend nunca autoritativo em dinheiro/permissão.
4. Sem segredos no repo/frontend/logs.
5. Financeiro: transacional, idempotente, auditável, append-only.
6. Não afirmar pronto/seguro/integrado sem evidência.
7. Marcar CONFIRMADO/IMPLEMENTADO/PARCIAL/PENDENTE/HIPÓTESE/INACESSÍVEL.
8. Sem ação destrutiva/remota sem autorização explícita.

## 10. Rastreio de fases
- F1 Inspeção: CONCLUÍDA.
- F2 Documentação: CONCLUÍDA (este arquivo).
- F3 Fundação: PARCIAL (frontend+backend scaffold+docker files; DB/auth real pendentes).
- F4 Marketplace: PARCIAL (UI demo + API demo read-only).
- F5 Steam: PARCIAL (OpenID + priceoverview implementados; inventário/trade pendentes).
- F6 Financeiro real: PARCIAL (cálculo/ledger fundação + testes; sem DB/pagamentos/saques reais).
- F7 Segurança/antifraude: PARCIAL (helmet/cors/validação/env; RBAC/MFA/antifraude/auditoria pendentes).
- F8 Infra: PARCIAL (compose/dockerfile; sem deploy/backup validado).
- F9 GitHub Pages: PARCIAL (workflow pronto).
- F10 Validação geral: PARCIAL (builds+testes unitários PASS; integração/runtime real NÃO VERIFICADO).

## 11. Limitações desta entrega
- Sem integração real Steam/pagamento/DB.
- Catálogo DEMO (frontend e backend).
- Ledger in-memory (fundação); produção exige Postgres+migrations+transações.
- Docker compose não executado neste ambiente.
- Não fazer push/deploy sem autorização explícita do usuário. (Autorização de commit+push foi dada nesta conversa; executar somente após validação local.)