# Módulo: Blog / CMS interno (HYPER)

Blog simples para SEO de conteúdo e autoridade. Posts gerenciados
pelo painel admin (`features/admin`), renderizados via App Router em
`app/blog/[slug]`.

## Ativar
`siteConfig.features.blog = true` + descomentar rota em `app/blog/`.

## Decisão técnica
Conteúdo em MDX (arquivos) por padrão — mais barato e rápido que CMS
headless externo. Se o cliente precisa que pessoas não-técnicas
publiquem sozinhas, trocar por Sanity/Strapi aqui dentro, isolado.
