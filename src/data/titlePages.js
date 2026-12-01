const nomeCampanha = 'Promoção Sua Compra Vale Ouro';
export const titlePages = [
  {
    path: '/',
    title: nomeCampanha,
  },




  {
    path: '/cadastrar/',
    title: `${nomeCampanha} - Cadastrar`,
  },
  {
    path: '/login/',
    title: `${nomeCampanha} - Login`,
  },
  {
    path: '/recuperar-senha/',
    title: `${nomeCampanha} - Recuperar Senha`,
  },
  {
    // rota real (o link do e-mail leva o PIN); a página aplica este título (o App.jsx casa só caminho exato)
    path: '/recuperar-senha/:token/',
    title: `${nomeCampanha} - Recuperar Senha`,
  },
  {
    path: '/minhas-compras/',
    title: `${nomeCampanha} - Minhas Compras`,
  },
  {
    path: '/game/',
    title: `${nomeCampanha} - Caixa Premiada`,
  },
  {
    path: '/meus-premios/',
    title: `${nomeCampanha} - Meus Prêmios`,
  },
  {
    path: '/meus-dados/',
    title: `${nomeCampanha} - Meus Dados`,
  },
  {
    path: '/alterar-senha/',
    title: `${nomeCampanha} - Alterar Senha`,
  },
  {
    path: '/ganhadores/',
    title: `${nomeCampanha} - Ganhadores`,
  },
  {
    path: '/cadastrar-cupons/',
    title: `${nomeCampanha} - Cadastrar Cupons`,
  },
  {
    path: '/produtos-participantes/',
    title: `${nomeCampanha} - Produtos Participantes`,
  },
  {
    path: '/redes-participantes/',
    title: `${nomeCampanha} - Redes Participantes`,
  },
];
