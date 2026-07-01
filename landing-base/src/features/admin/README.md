# Feature: Admin Panel (Tier MEDIUM+)

Painel administrativo simples para o **dono do negócio** (não o usuário
final) gerenciar produtos/serviços vendidos pela landing page e
acompanhar pedidos.

## Pré-requisitos para ativar

1. `siteConfig.features.adminPanel = true` em `src/config/site.config.ts`.
2. Banco de dados configurado (ver `src/lib/db.ts` e `prisma/schema.prisma`).
3. Variáveis de ambiente de autenticação (`AUTH_SECRET`, etc.) — ver `.env.example`.

## Estrutura

```
features/admin/
├── components/   -> UI específica do painel (tabelas, formulários)
└── lib/          -> regras de negócio do admin (CRUD de produtos/pedidos)

app/admin/        -> rotas Next.js que montam essas peças (App Router)
```

## Regra de ouro

Nenhum componente fora de `features/admin` deve importar algo daqui.
A home pública (`components/sections/*`) não sabe que o admin existe —
isso evita que o bundle do cliente BASIC carregue código do admin à toa.

## Status neste boilerplate

Esqueleto funcional com autenticação mockada e CRUD em memória, para
servir de ponto de partida. Trocar por Prisma + Postgres real antes de
ir pra produção (ver `lib/db.ts`).
