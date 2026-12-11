const STORAGE_KEY = "mc27_demo_state_v1";

export const DEMO_TOKEN = "demo-jwt-token-portfolio-mc27";

export const createInitialDemoState = () => {
  const hoje = new Date();
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1);
  const fim = new Date(hoje.getFullYear(), hoje.getMonth() + 3, 28);
  const fmt = (d) => d.toISOString().slice(0, 10);

  return {
    campaign: {
      nome_campanha: "Promoção Marcas Campeãs 2027 (Demo)",
      data_inicio_campanha: fmt(inicio),
      data_fim_campanha: fmt(fim),
      wpp_atendimento: "(11) 99999-0000",
      email_sac: "contato@exemplo-demo.com.br",
      link_video: "",
      site_cliente: "https://apas.com.br/",
      rede_rc: "https://github.com/",
      rede_instagram: "https://instagram.com/",
      rede_facebook: "https://facebook.com/",
      rede_youtube: "https://youtube.com/",
    },
    user: {
      nome: "Maria Silva Demo",
      numero_documento: "52998224725",
      email: "maria.demo@exemplo.com",
      telefone: "11999998888",
      data_nascimento: "1994-05-15",
      cep: "01310-100",
      endereco: "Av. Paulista",
      numero: "1000",
      complemento: "Apto 42",
      bairro: "Bela Vista",
      cidade: "São Paulo",
      estado: "SP",
      sexo: "F",
    },
    chances_disponiveis: 3,
    cupons: [
      {
        id_pedido: 1001,
        numero_cupom: "000145892",
        chave_acesso: "35261112345678000199650010001458921000145892",
        data_compra: "2026-11-18",
        data_cadastro: "2026-11-18 14:22:10",
        valor_total: 185.4,
        valor_produtos_participantes: 142.9,
        status: "Aprovado",
        nome_loja: "Supermercado Exemplo - Paulista",
        produtos: [
          { nome: "Café Tradicional 500g", quantidade: 2, valor: 39.8, acelerador: true },
          { nome: "Sabão Líquido 3L", quantidade: 1, valor: 45.9, acelerador: true },
          { nome: "Arroz Tipo 1 5kg", quantidade: 2, valor: 57.2, acelerador: false },
        ],
        numeros_da_sorte: ["042-18492", "042-18493"],
      },
      {
        id_pedido: 1002,
        numero_cupom: "000149321",
        chave_acesso: "35261112345678000199650010001493211000149321",
        data_compra: "2026-11-25",
        data_cadastro: "2026-11-25 18:05:44",
        valor_total: 98.5,
        valor_produtos_participantes: 84.0,
        status: "Aprovado",
        nome_loja: "Rede Modelo - Moema",
        produtos: [
          { nome: "Achocolatado em Pó 400g", quantidade: 3, valor: 36.0, acelerador: true },
          { nome: "Biscoito Recheado 140g", quantidade: 4, valor: 18.0, acelerador: false },
          { nome: "Detergente Neutro 500ml", quantidade: 6, valor: 30.0, acelerador: false },
        ],
        numeros_da_sorte: ["042-29104"],
      },
      {
        id_pedido: 1003,
        numero_cupom: "000152010",
        chave_acesso: "35261112345678000199650010001520101000152010",
        data_compra: "2026-12-04",
        data_cadastro: "2026-12-04 10:11:02",
        valor_total: 64.9,
        valor_produtos_participantes: 64.9,
        status: "Em análise",
        nome_loja: "Supermercado Exemplo - Pinheiros",
        produtos: [
          { nome: "Azeite Extra Virgem 500ml", quantidade: 1, valor: 42.9, acelerador: true },
          { nome: "Macarrão Espaguete 500g", quantidade: 4, valor: 22.0, acelerador: false },
        ],
        numeros_da_sorte: [],
      },
    ],
    awards: [
      { desc_premio: "200", nome: "Vale-compras R$ 200" },
      { desc_premio: "100", nome: "Vale-compras R$ 100" },
    ],
    winners: [
      { nome: "Ana Paula S.", cidade: "São Paulo", uf: "SP", nome_premio: "Vale-compras R$ 500", data_sorteio: "2026-11-20", numero_da_sorte: "014-88210" },
      { nome: "Carlos Eduardo M.", cidade: "Campinas", uf: "SP", nome_premio: "Vale-compras R$ 300", data_sorteio: "2026-11-27", numero_da_sorte: "028-44109" },
      { nome: "Juliana Ferreira", cidade: "Santos", uf: "SP", nome_premio: "Smartphone", data_sorteio: "2026-12-01", numero_da_sorte: "031-77312" },
    ],
    winnersInstant: [
      { nome: "Roberto Almeida", cidade: "Guarulhos", uf: "SP", nome_premio: "Vale-compras R$ 200", data_sorteio: "2026-11-19" },
      { nome: "Fernanda Costa", cidade: "Ribeirão Preto", uf: "SP", nome_premio: "Vale-compras R$ 100", data_sorteio: "2026-11-24" },
      { nome: "Lucas Oliveira", cidade: "Sorocaba", uf: "SP", nome_premio: "Vale-compras R$ 300", data_sorteio: "2026-12-02" },
    ],
    products: [
      { id_produto: 1, categoria: "Alimentos", marca: "Café Exemplo", produto: "Café Tradicional Torrado e Moído 500g", ean: "7891000000011", produto_participante: "I", img: null },
      { id_produto: 2, categoria: "Limpeza", marca: "Brilho Max", produto: "Sabão Líquido Concentrado 3L", ean: "7891000000028", produto_participante: "I", img: null },
      { id_produto: 3, categoria: "Alimentos", marca: "Grão Nobre", produto: "Arroz Branco Tipo 1 5kg", ean: "7891000000035", produto_participante: "P", img: null },
      { id_produto: 4, categoria: "Bebidas", marca: "ChocoBom", produto: "Achocolatado em Pó 400g", ean: "7891000000042", produto_participante: "I", img: null },
      { id_produto: 5, categoria: "Mercearia", marca: "Oliva Real", produto: "Azeite Extra Virgem 500ml", ean: "7891000000059", produto_participante: "I", img: null },
      { id_produto: 6, categoria: "Limpeza", marca: "Brilho Max", produto: "Detergente Neutro 500ml", ean: "7891000000066", produto_participante: "P", img: null },
    ],
    branches: {
      branches: [
        {
          branch: "Supermercado Exemplo",
          units: [
            { idfilial: 1, endereco: "Av. Paulista", numero: "1200", complemento: "", bairro: "Bela Vista", cidade: "São Paulo", uf: "SP", cep: "01310-100", cnpj: "12.345.678/0001-99" },
            { idfilial: 2, endereco: "Rua dos Pinheiros", numero: "450", complemento: "Loja 1", bairro: "Pinheiros", cidade: "São Paulo", uf: "SP", cep: "05422-000", cnpj: "12.345.678/0002-80" },
          ],
        },
        {
          branch: "Rede Modelo",
          units: [
            { idfilial: 3, endereco: "Av. Ibirapuera", numero: "2100", complemento: "", bairro: "Moema", cidade: "São Paulo", uf: "SP", cep: "04028-001", cnpj: "98.765.432/0001-10" },
          ],
        },
      ],
    },
    faq: [
      {
        ds_nome_categoria: "Como Participar",
        ds_pergunta: "Como faço para participar da promoção?",
        ds_resposta: "Compre produtos das marcas participantes em uma das redes cadastradas, faça login ou cadastro no site e registre a chave de acesso da sua nota fiscal.",
      },
      {
        ds_nome_categoria: "Como Participar",
        ds_pergunta: "O que são produtos aceleradores?",
        ds_resposta: "Produtos aceleradores garantem chances extras na gamificação e números da sorte adicionais para os sorteios.",
      },
      {
        ds_nome_categoria: "Prêmios e Sorteios",
        ds_pergunta: "Como resgato meus prêmios instantâneos?",
        ds_resposta: "Os prêmios instantâneos ficam disponíveis na página Meus Prêmios com instruções completas para resgate.",
      },
      {
        ds_nome_categoria: "Modo Demonstração",
        ds_pergunta: "Os dados desta versão são reais?",
        ds_resposta: "Não. Esta é uma versão pública de portfólio que utiliza um Mock Adapter no Axios com persistência em localStorage, mantendo toda a integração real com React Query.",
      },
    ],
  };
};

export const loadDemoState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback para estado inicial
  }
  const initial = createInitialDemoState();
  saveDemoState(initial);
  return initial;
};

export const saveDemoState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignora quota errors em modo privado
  }
};

export const resetDemoState = () => {
  const initial = createInitialDemoState();
  saveDemoState(initial);
  return initial;
};
