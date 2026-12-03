---
name: link-aprovacao-jamilly
description: Cria e publica o link de aprovação de conteúdo de qualquer cliente (páginas como Todeschini, Renan, Criare, Eletromegaluz, Jamil Sorvetes) com o código-modelo, e-mails da equipe, logo/favicon do cliente e arquivos já localizados no PC, e publica na Vercel. Use para "link de aprovação", "página de aprovação", "aprovação do mês", "fazer igual ao do Todeschini/Renan", ou para acrescentar mês/posts a um link existente. Modelo recomendado: Haiku médio.
---

# Link de aprovação (código local, sem depender de ferramenta externa)

Entregar o link publicado. Não pedir passo manual. A skill é autossuficiente: `modelo/` (página completa), `ferramentas/novo_aprovacao.py` (cria a pasta) e `clientes.md` (e-mails, logos e pastas por cliente). A skill `aprovacao-conteudo-v4og` é o caminho antigo via ferramenta remota; se `entregar_aprovacao` não existir, use esta.

## Portátil
Em outro PC ou outra Vercel/Supabase: ver `SETUP.md` (instalação, `supabase.sql` para banco próprio, `vercel login`). `exemplo/` traz um config preenchido com mídias de teste; `clientes.md` é só o registro da V4.

## O que a página faz
Identidade V4 Oliveira Gasparetto & Co, cliente no topo com logo, meses em abas, calendário, prévia do feed 4:5, modal com carrossel/vídeo/legenda, Aprovar / Ajuste / Comentário salvos no Supabase (tabela `aprovacao_conteudo`, chave = `codigo`) e envio por e-mail para a equipe. Só `config.js` e `media/` mudam por cliente. Não alterar `index.html` do modelo, salvo pedido de mudança de layout para todos.

## Passo a passo
1. **Dados:** cliente, mês, arquivos (se faltar, procurar em `clientes.md`, Downloads, Drive e Obsidian antes de perguntar), legendas exatas (Doc da pauta ou nota do Obsidian) e e-mails (`clientes.md`; novo: Looply `consultar_equipe` e `Equipe.md`; sempre incluir a Jamilly).
2. **Logo e favicon:** de `clientes.md`; favicon = logo do cliente, nunca o da V4.
3. **Criar a pasta:**
   ```
   python "<pasta desta skill>/ferramentas/novo_aprovacao.py" <codigo> "<Cliente>" "email1,email2" "<logo.png>" "<pasta com imagens e mp4>"
   ```
   Gera `<Downloads ou $APROVACAO_OUT>/<codigo>-aprovacao` (nunca reutiliza a pasta de outro cliente), converte imagens para webp 1080 e copia os mp4.
4. **Preencher `config.js`**, um objeto por post na ordem da pauta:
   - Carrossel: `{ n, d:'25/11', k:C, t:'Título', imgs: seq('c1',7), note:'...', cap:'legenda exata' }`
   - Estático: `k:E, imgs:['e2']`
   - Reels: `k:R, imgs:['r3-capa'], video:'r3'` (arquivo `media/r3.mp4`)
   - Vários meses: mais objetos em `meses`. Várias praças em abas: referência em `Downloads\todeschini-aprovacao\config.js`.
   Legenda e texto exatos, sem reescrever.
5. **Conferir:** `python -m http.server 8080` na pasta e abrir em 1440 e 390 de largura: logo certa, favicon na aba, todos os posts, vídeo toca, legenda completa, botões respondem. Mudou imagem: trocar `assetv`.
6. **Publicar:** na pasta, `vercel --yes --prod` (projeto `<codigo>-aprovacao`). Devolver o link e acrescentar a linha em `clientes.md`.
7. **Obsidian:** anotar link, mês e destinatários em `1 Clientes\<cliente>`.

## Acrescentar mês ou post a link existente
Backup do `config.js` em `Downloads\<codigo>-aprovacao`, adicionar mídia e posts, trocar `assetv`, `vercel --yes --prod`.

## Prompt de uso
```
/link-aprovacao-jamilly Link de aprovação de [mês] para [cliente].
Arquivos: [caminho dos posts/vídeos] (se não disser, procure em clientes.md e Downloads).
Legendas exatas: [Doc/nota/caminho].
E-mails: use os do registro; adicione: [extras].
Logo: do registro ou [caminho]. Favicon = logo do cliente.
Publique na Vercel e me devolva o link.
```
