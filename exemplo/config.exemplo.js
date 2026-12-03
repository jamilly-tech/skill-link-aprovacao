// ============================================================
//  CONFIGURAÇÃO DO CLIENTE: é o único arquivo que muda por cliente
// ============================================================
window.APROVACAO = {
  // Nome que aparece no topo da página e no assunto dos e-mails
  cliente: 'Cliente Exemplo',

  // Código único do cliente (minúsculas, números e hífen). Separa as respostas no banco.
  // Nunca reutilize o código de outro cliente.
  codigo: 'cliente-exemplo',

  // Endereços do botão "Enviar respostas por e-mail". O envio automático usa a tabela aprovacao_destinatarios (ver SKILL.md).
  emails: ['jamilly@v4company.com', 'account@v4company.com', 'coordenador@v4company.com'],

  // Meses: o mais recente primeiro. Cada post:
  //   n: número do post | d: data 'DD/MM' | k: tipo (C = Carrossel, E = Estático, R = Reels)
  //   t: título | imgs: imagens em media/ (sem .webp) | seq('prefixo', qtd) gera prefixo-1..N
  //   video: nome do .mp4 em media/ (opcional) | labels: nomes das abas (ex.: ['Feed','Story'])
  //   note: aviso no topo do post (ex.: 'Vídeo em gravação. Aprove a capa e a legenda.')
  //   cap: legenda (texto entre crases; pode ter quebras de linha)
  meses: (seq, R, C, E) => [
    {
      id: 'nov', nome: 'Novembro', ano: '2026',
      drive: '', // id da pasta do mês no Drive (só para referência interna; não aparece na página)
      posts: [
        { n: 1, d: '03/11', k: C, t: 'Exemplo de carrossel', imgs: seq('exemplo-01', 3),
          cap: `Legenda do carrossel.

Pode ter mais de um parágrafo.` },
        { n: 2, d: '05/11', k: E, t: 'Exemplo de post estático', imgs: ['exemplo-02'],
          cap: `Legenda do post estático.` },
        { n: 3, d: '07/11', k: R, t: 'Exemplo de reels (só capa)', imgs: ['exemplo-03-capa'],
          note: 'Vídeo em gravação. Aprove a capa e a legenda.',
          cap: `Legenda do reels.` },
      ],
    },
  ],
};
