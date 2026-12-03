// Configuração do cliente: [CLIENTE] · [MÊS/ANO]
window.APROVACAO = {
  cliente: '[CLIENTE]',
  codigo: '[codigo-em-minusculas]',   // slug: chave das respostas no Supabase
  // Outro Supabase (outra conta/PC)? Preencha os dois. Vazio = banco padrão da V4.
  supabaseUrl: '',   // ex.: 'https://xxxx.supabase.co'
  supabaseKey: '',   // chave publishable/anon do projeto
  ratio: '45',                         // 45 = posts 4:5; 169 etc. conforme o modelo
  assetv: 'v0000a',                    // mude a cada troca de imagem (cache)
  emails: ['jamilly@v4company.com'],
  pessoas: [
    { nome: 'Jamilly', email: 'jamilly@v4company.com' },
  ],
  meses: (seq, R, C, E) => [
    {
      id: 'nov', nome: 'Novembro', ano: '2026', drive: '',
      posts: [
        // Carrossel: imgs = nomes dos arquivos em media/ sem extensão (.webp)
        { n: 1, d: '25/11', k: C, t: 'Título do post', imgs: seq('c1', 5),
          note: 'Observação para o aprovador. Pode ajustar.',
          cap: 'Legenda exata, com hashtags.' },
        // Estático: k: E, imgs: ['e2']   |   Reels: k: R, imgs: ['r3-capa'], video: 'r3' (arquivo media/r3.mp4)
      ],
    },
  ],
};
