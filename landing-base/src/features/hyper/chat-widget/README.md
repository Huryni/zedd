# Módulo: Chat ao vivo (HYPER)

Por padrão, integra um widget de terceiro (Crisp, Tawk.to ou
WhatsApp Business API) via script injetado — não construímos chat do
zero, isso encareceria sem necessidade.

## Ativar
`siteConfig.features.liveChat = true` + definir `NEXT_PUBLIC_CHAT_PROVIDER`
e a chave do provedor escolhido no `.env`.
