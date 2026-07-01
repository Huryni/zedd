# Precificação — Landing Base

Valores de referência em **R$ (BRL)**, para o mercado brasileiro,
considerando desenvolvimento freelancer/agência pequena. Ajuste para
cima conforme posicionamento, urgência do prazo e complexidade real
de cada projeto.

Os valores cobrem **desenvolvimento (setup)**. Hospedagem, domínio e
serviços de terceiro (gateway de pagamento, e-mail transacional, chat)
são à parte e cobrados como custo mensal recorrente, repassado ou não
ao cliente conforme seu modelo de negócio.

---

## Nível 1 — Básico

**R$ 1.500 – R$ 2.500** (entrega em ~3–7 dias úteis)

Landing institucional, sem backend, sem persistência de dados além de
formulário de contato.

| Incluso                                                         |     |
| --------------------------------------------------------------- | --- |
| Até 6 seções (hero, sobre, recursos, depoimentos, FAQ, contato) | ✅  |
| Design responsivo                                               | ✅  |
| Formulário de contato (e-mail/WhatsApp)                         | ✅  |
| SEO básico (meta tags, sitemap, Open Graph)                     | ✅  |
| Deploy em domínio próprio                                       | ✅  |
| Painel administrativo                                           | ❌  |
| Pagamento online                                                | ❌  |

**Custo mensal do cliente final:** R$ 0–30 (hospedagem estática, ex: Vercel free tier + domínio).

**Por que esse preço:** é o tier que mais se aproxima de "template
aplicado com identidade visual do cliente" — o trabalho é
majoritariamente de design/copy e ajuste fino, não de engenharia.

---

## Nível 2 — Médio

**R$ 4.000 – R$ 7.000** (entrega em ~2–4 semanas)

Tudo do Básico + capacidade de vender online e um painel simples para
o dono gerenciar produtos e acompanhar pedidos.

| Incluso (além do Básico)                      |     |
| --------------------------------------------- | --- |
| Painel administrativo (login protegido)       | ✅  |
| Cadastro/edição de produtos ou serviços       | ✅  |
| Integração de pagamento (Stripe/Mercado Pago) | ✅  |
| Checkout simples                              | ✅  |
| Dashboard de pedidos/vendas                   | ✅  |
| Banco de dados (Postgres)                     | ✅  |

**Custo mensal do cliente final:** R$ 50–150 (hospedagem + banco de dados, ex: Vercel + Supabase/Neon, fora taxa do gateway de pagamento por transação, tipicamente 3,99–4,99%).

**Por que esse preço:** inclui autenticação, modelagem de banco,
integração de webhook de pagamento e telas de gestão — é
desenvolvimento de aplicação, não só de página.

---

## Nível 3 — Hyper

**R$ 8.000 – R$ 20.000+** (entrega variável, depende dos módulos)

Tudo do Médio + um catálogo de módulos que o cliente escolhe conforme
necessidade. Preço final = base do Médio + soma dos add-ons
escolhidos.

### Add-ons disponíveis

| Módulo                    | Preço               | O que resolve                            |
| ------------------------- | ------------------- | ---------------------------------------- |
| Blog / CMS interno        | R$ 1.500 – R$ 2.500 | SEO de conteúdo, autoridade de marca     |
| Funil multi-etapas / quiz | R$ 1.200 – R$ 2.000 | Captação de lead qualificado             |
| Chat ao vivo              | R$ 800 – R$ 1.500   | Atendimento em tempo real                |
| Agendamento (booking)     | R$ 1.500 – R$ 2.500 | Venda de horário/serviço                 |
| Multilíngue (i18n)        | R$ 1.000 – R$ 1.800 | Audiência internacional                  |
| A/B testing               | R$ 1.200 – R$ 2.000 | Otimização de conversão orientada a dado |
| Área de membros / login   | R$ 2.000 – R$ 3.500 | Conteúdo/produto exclusivo por usuário   |
| Analytics avançado        | R$ 800 – R$ 1.500   | Funil de eventos, atribuição             |

### Exemplo de combo comum

> Médio (R$ 5.000) + Blog (R$ 2.000) + Área de membros (R$ 3.000)
> = **R$ 10.000**

**Custo mensal do cliente final:** dimensionado por demanda — projetos
com área de membros ou alto tráfego costumam ficar entre R$ 150–500/mês
de infraestrutura.

**Por que esse preço:** cada módulo é um subsistema com sua própria
modelagem de dados, estado e (às vezes) integração de terceiro. O
catálogo evita vender "Hyper" como pacote fechado caro demais para
quem só precisa de 1–2 módulos.

---

## Resumo comparativo

|                | Básico         | Médio          | Hyper            |
| -------------- | -------------- | -------------- | ---------------- |
| Setup          | R$ 1.500–2.500 | R$ 4.000–7.000 | R$ 8.000–20.000+ |
| Prazo típico   | 3–7 dias       | 2–4 semanas    | 4–8+ semanas     |
| Banco de dados | Não            | Sim            | Sim              |
| Pagamento      | Não            | Sim            | Sim              |
| Painel admin   | Não            | Sim (básico)   | Sim (completo)   |
| Módulos extra  | Não            | Não            | Sim, à la carte  |

> Esta tabela também está disponível como dado estruturado em
> `src/config/pricing.ts`, usada pela seção `Pricing` da própria
> landing page para exibir os planos ao visitante final.
