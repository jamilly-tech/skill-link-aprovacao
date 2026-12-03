# Instalar em outro PC / outra conta Vercel

## 1. Levar a skill
Copiar a pasta inteira `link-aprovacao-jamilly` (ou descompactar o zip) para:
- Windows: `C:\Users\<usuario>\.claude\skills\`
- Mac/Linux: `~/.claude/skills/`
Reiniciar o Claude Code. A skill aparece como `link-aprovacao-jamilly`.

## 2. Requisitos no PC novo
- Python 3 + Pillow: `pip install pillow`
- Node + Vercel CLI: `npm i -g vercel`, depois `vercel login` (conta que vai hospedar)

## 3. Banco das respostas (escolha um)
- **Manter o banco da V4** (padrão): nada a fazer; o `index.html` já aponta para ele.
- **Banco próprio:** criar projeto grátis em supabase.com, rodar `supabase.sql` no SQL Editor, e em cada `config.js` preencher `supabaseUrl` e `supabaseKey` (chave publishable/anon, Settings > API).

## 4. E-mail
Sem servidor: usa formsubmit.co. No primeiro envio, cada e-mail destinatário recebe uma confirmação do FormSubmit; precisa clicar em "Activate" uma vez.

## 5. Publicar (outra Vercel)
Na pasta do cliente: `vercel --yes --prod --name <codigo>-aprovacao`. O link será `https://<codigo>-aprovacao.vercel.app`. Em conta de equipe, usar `--scope <time>`.
Desligar "Vercel Authentication" do projeto (Settings > Deployment Protection) se o link pedir login.

## 6. Testar
`python -m http.server 8080` na pasta do cliente; abrir em 1440 e 390 de largura.
