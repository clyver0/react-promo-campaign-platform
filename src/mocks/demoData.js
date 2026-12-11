const STORAGE_KEY = "mc27_demo_state_v4";

export const DEMO_TOKEN = "demo-jwt-token-portfolio-mc27";

const MARCAS_FILES = [
  "ACTIVIA.jpg",
  "ADES.jpg",
  "ANDORINHA.jpg",
  "ANTIMOS.jpg",
  "BATAVO.jpg",
  "CHAMYTO.jpg",
  "COCA COLA.jpg",
  "COPACOL.jpg",
  "CORPUS.jpg",
  "DANETTE.jpg",
  "DANONE ZERO.jpg",
  "DANONINHO.jpg",
  "DEL VALLE.jpg",
  "ELEGE.jpg",
  "FANTA.jpg",
  "FARMAX.jpg",
  "GALBANI.jpg",
  "GOMES DA COSTA.jpg",
  "HERBISSIMO.jpg",
  "ITAMBÉ.jpg",
  "KITANO.jpg",
  "KOLESTON.jpg",
  "LEÃO.jpg",
  "LIFREE.jpg",
  "MAMYPOKO.jpg",
  "MELITTA.jpg",
  "MINALBA.jpg",
  "MODESS.jpg",
  "NATURAL BABY.jpg",
  "NATURAL MILK.jpg",
  "PANASONIC.jpg",
  "PANCO.jpg",
  "PENSE ZERO.jpg",
  "PETRA.jpg",
  "PRESIDENT.jpg",
  "QUALIMAX.jpg",
  "QUATÁ.jpg",
  "SCHWEPPES.jpg",
  "SEARA GOURMET.jpg",
  "SEARA.jpg",
  "SKALA.jpg",
  "SPRITE.jpg",
  "TNT ENERGY.jpg",
  "TNT SPORTS.jpg",
  "TRAMONTINA.jpg",
  "YOKI.jpg",
  "YOPRO.jpg",
];

const formatarNomeMarca = (filename) =>
  filename
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/(^|\s)\S/g, (l) => l.toUpperCase());

export const DEMO_MARCAS = MARCAS_FILES.map((file) => ({
  marca: formatarNomeMarca(file),
  img: encodeURI(`/images/marcas/${file}`),
}));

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
    chances_disponiveis: 4,
    game_results: ["100", "300", "500", false],
    game_plays: 0,
    cupons: [
      {
        id_pedido: 1001,
        numero_cupom: "000145892",
        codigo: "35261112345678000199650010001458921000145892",
        chave_acesso: "35261112345678000199650010001458921000145892",
        dt_emissao: "2026-11-18",
        data_compra: "2026-11-18",
        data_cadastro: "2026-11-18 14:22:10",
        valor_total: "185.40",
        valor_produtos_participantes: 142.9,
        status: "Aprovado",
        nome_filial: "AYUMI - Paulista",
        nome_loja: "AYUMI - Paulista",
        cnpj_filial: "12345678000199",
        total_produtos_participantes: 2,
        total_produtos_impulsionadores: 3,
        num_sorte: 2,
        produtos: [
          { nome: "Filtro de Papel Melitta 102", quantidade: 2, valor: 39.8, acelerador: true },
          { nome: "Texas Burger Seara 672g", quantidade: 1, valor: 45.9, acelerador: true },
          { nome: "Pão de Forma Panco 500g", quantidade: 2, valor: 57.2, acelerador: false },
        ],
        numeros_da_sorte: ["042-18492", "042-18493"],
      },
      {
        id_pedido: 1002,
        numero_cupom: "000149321",
        codigo: "35261198765432000110650010001493211000149321",
        chave_acesso: "35261198765432000110650010001493211000149321",
        dt_emissao: "2026-11-25",
        data_compra: "2026-11-25",
        data_cadastro: "2026-11-25 18:05:44",
        valor_total: "98.50",
        valor_produtos_participantes: 84.0,
        status: "Aprovado",
        nome_filial: "BOA - Moema",
        nome_loja: "BOA - Moema",
        cnpj_filial: "98765432000110",
        total_produtos_participantes: 10,
        total_produtos_impulsionadores: 3,
        num_sorte: 1,
        produtos: [
          { nome: "Atum em Pedaços Gomes da Costa", quantidade: 3, valor: 36.0, acelerador: true },
          { nome: "Iogurte Danone Morango 170g", quantidade: 4, valor: 18.0, acelerador: false },
          { nome: "Sprite Sem Açúcar 350ml", quantidade: 6, valor: 30.0, acelerador: false },
        ],
        numeros_da_sorte: ["042-29104"],
      },
      {
        id_pedido: 1003,
        numero_cupom: "000152010",
        codigo: "35261212345678000280650010001520101000152010",
        chave_acesso: "35261212345678000280650010001520101000152010",
        dt_emissao: "2026-12-04",
        data_compra: "2026-12-04",
        data_cadastro: "2026-12-04 10:11:02",
        valor_total: "64.90",
        valor_produtos_participantes: 64.9,
        status: "Em aprovação",
        nome_filial: "BARONESA - Pinheiros",
        nome_loja: "BARONESA - Pinheiros",
        cnpj_filial: "12345678000280",
        total_produtos_participantes: 4,
        total_produtos_impulsionadores: 1,
        num_sorte: 0,
        produtos: [
          { nome: "Filé de Tilápia Copacol 400g", quantidade: 1, valor: 42.9, acelerador: true },
          { nome: "Amendoim Pralinê Yoki", quantidade: 4, valor: 22.0, acelerador: false },
        ],
        numeros_da_sorte: [],
      },
    ],
    awards: [
      { desc_premio: "100", nome: "Vale-compras R$ 100" },
    ],
    winners: [
      {
        nome: "Ana Paula S.",
        numero_documento: "***.321.654-**",
        cidade: "São Paulo",
        uf: "SP",
        nome_premio: "Vale-compras R$ 500",
        dt_premio: "2026-11-20",
        data_sorteio: "2026-11-20",
        numero_da_sorte: "014-88210",
      },
      {
        nome: "Carlos Eduardo M.",
        numero_documento: "***.741.852-**",
        cidade: "Campinas",
        uf: "SP",
        nome_premio: "Vale-compras R$ 300",
        dt_premio: "2026-11-27",
        data_sorteio: "2026-11-27",
        numero_da_sorte: "028-44109",
      },
      {
        nome: "Juliana Ferreira",
        numero_documento: "***.963.258-**",
        cidade: "Santos",
        uf: "SP",
        nome_premio: "Smartphone",
        dt_premio: "2026-12-01",
        data_sorteio: "2026-12-01",
        numero_da_sorte: "031-77312",
      },
      {
        nome: "Marcos Vinícius R.",
        numero_documento: "***.159.753-**",
        cidade: "São Paulo",
        uf: "SP",
        nome_premio: "20000",
        dt_premio: "2026-12-10",
        data_sorteio: "2026-12-10",
        numero_da_sorte: "042-99001",
      },
    ],
    winnersInstant: [
      {
        nome: "Roberto Almeida",
        numero_documento: "***.456.789-**",
        cidade: "Guarulhos",
        uf: "SP",
        desc_premio: "500",
        nome_premio: "Vale-compras R$ 500",
        nome_fantasia: "AYUMI - Paulista",
        dt_saida_premio: "2026-11-19",
        data_sorteio: "2026-11-19",
      },
      {
        nome: "Fernanda Costa",
        numero_documento: "***.654.321-**",
        cidade: "Ribeirão Preto",
        uf: "SP",
        desc_premio: "100",
        nome_premio: "Vale-compras R$ 100",
        nome_fantasia: "BOA - Moema",
        dt_saida_premio: "2026-11-24",
        data_sorteio: "2026-11-24",
      },
      {
        nome: "Lucas Oliveira",
        numero_documento: "***.852.963-**",
        cidade: "Sorocaba",
        uf: "SP",
        desc_premio: "300",
        nome_premio: "Vale-compras R$ 300",
        nome_fantasia: "BARONESA - Pinheiros",
        dt_saida_premio: "2026-12-02",
        data_sorteio: "2026-12-02",
      },
      {
        nome: "Patrícia Mendes",
        numero_documento: "***.147.258-**",
        cidade: "Campinas",
        uf: "SP",
        desc_premio: "500",
        nome_premio: "Vale-compras R$ 500",
        nome_fantasia: "BANDEIRAS - Campinas",
        dt_saida_premio: "2026-12-06",
        data_sorteio: "2026-12-06",
      },
    ],
    marcas: DEMO_MARCAS,
    products: [
      { id_produto: 1, categoria: "Alimentos", marca: "Yoki", produto: "Amendoim Doce Pralinê", ean: "7891095002160", produto_participante: "I", img: "/images/products/7891095002160.jpg" },
      { id_produto: 2, categoria: "Congelados", marca: "Seara", produto: "Texas Burger Tradicional 12 Unidades 672g", ean: "7894904002450", produto_participante: "I", img: "/images/products/7894904002450.jpg" },
      { id_produto: 3, categoria: "Higiene e Beleza", marca: "Skala", produto: "Creme de Tratamento Ceramidas 1000g", ean: "7897042004904", produto_participante: "I", img: "/images/products/7897042004904.jpg" },
      { id_produto: 4, categoria: "Laticínios", marca: "Batavo", produto: "Iogurte Cremoso Laranja, Cenoura e Mel 170g", ean: "7891097000195", produto_participante: "I", img: "/images/products/7891097000195.jpg" },
      { id_produto: 5, categoria: "Laticínios", marca: "Danone", produto: "Iogurte Morango 170g", ean: "7891025101376", produto_participante: "P", img: "/images/products/7891025101376.jpg" },
      { id_produto: 6, categoria: "Bebidas", marca: "Sprite", produto: "Refrigerante Sprite Sem Açúcar Limão Lata 350ml", ean: "7894900060010", produto_participante: "I", img: "/images/products/7894900060010.jpg" },
      { id_produto: 7, categoria: "Padaria", marca: "Panco", produto: "Pão de Forma Premium 500g", ean: "7891203010056", produto_participante: "I", img: "/images/products/7891203010056.jpg" },
      { id_produto: 8, categoria: "Higiene e Beleza", marca: "Herbissimo", produto: "Desodorante Aerossol 4 em 1 Blue Ice 250ml", ean: "7896049501515", produto_participante: "P", img: "/images/products/7896049501515.jpg" },
      { id_produto: 9, categoria: "Mercearia", marca: "Gomes Da Costa", produto: "Atum em Pedaços em Óleo", ean: "7891167011717", produto_participante: "I", img: "/images/products/7891167011717.jpg" },
      { id_produto: 10, categoria: "Laticínios", marca: "Itambé", produto: "Iogurte Natural Integral 170g", ean: "7896051121251", produto_participante: "I", img: "/images/products/7896051121251.jpg" },
      { id_produto: 11, categoria: "Mercearia", marca: "Melitta", produto: "Filtro de Papel Original 102 com 30 Unidades", ean: "7891021001885", produto_participante: "I", img: "/images/products/7891021001885.jpg" },
      { id_produto: 12, categoria: "Mercearia", marca: "Qualimax", produto: "Chocolate em Pó Solúvel 32% Cacau 200g", ean: "7891122109930", produto_participante: "P", img: "/images/products/7891122109930.jpg" },
      { id_produto: 13, categoria: "Higiene e Beleza", marca: "Koleston", produto: "Coloração Permanente 20 Preto", ean: "7891182016223", produto_participante: "I", img: "/images/products/7891182016223.jpg" },
      { id_produto: 14, categoria: "Utilidades", marca: "Panasonic", produto: "Pilha Alcalina Power AA com 2 Unidades", ean: "7896067200162", produto_participante: "P", img: "/images/products/7896067200162.jpg" },
      { id_produto: 15, categoria: "Congelados", marca: "Copacol", produto: "Filé de Tilápia Sem Pele Congelado 400g", ean: "7891527039351", produto_participante: "I", img: "/images/products/7891527039351.jpg" },
    ],
    branches: {
      branches: [
        {
          branch: "3 JOTA",
          units: [
            { idfilial: 1, endereco: "Av. Brasil", numero: "1450", complemento: "", bairro: "Centro", cidade: "Campinas", uf: "SP", cep: "13073-000", cnpj: "12.345.678/0001-01" },
          ],
        },
        {
          branch: "ACHEI",
          units: [
            { idfilial: 2, endereco: "Rua Voluntários da Pátria", numero: "890", complemento: "Loja 2", bairro: "Santana", cidade: "São Paulo", uf: "SP", cep: "02010-100", cnpj: "12.345.678/0002-02" },
          ],
        },
        {
          branch: "ALDER",
          units: [
            { idfilial: 3, endereco: "Av. dos Autonomistas", numero: "2210", complemento: "", bairro: "Vila Yara", cidade: "Osasco", uf: "SP", cep: "06020-010", cnpj: "12.345.678/0003-03" },
          ],
        },
        {
          branch: "ANTUNES",
          units: [
            { idfilial: 4, endereco: "Rua Marechal Deodoro", numero: "540", complemento: "", bairro: "Centro", cidade: "São Bernardo do Campo", uf: "SP", cep: "09710-000", cnpj: "12.345.678/0004-04" },
          ],
        },
        {
          branch: "AO FIEL BARATEIRO",
          units: [
            { idfilial: 5, endereco: "Av. Mateo Bei", numero: "1980", complemento: "", bairro: "São Mateus", cidade: "São Paulo", uf: "SP", cep: "03949-200", cnpj: "12.345.678/0005-05" },
          ],
        },
        {
          branch: "ATACAREJO",
          units: [
            { idfilial: 6, endereco: "Av. Presidente Dutra", numero: "3400", complemento: "Galpão A", bairro: "Cumbica", cidade: "Guarulhos", uf: "SP", cep: "07220-000", cnpj: "12.345.678/0006-06" },
          ],
        },
        {
          branch: "AVANTE",
          units: [
            { idfilial: 7, endereco: "Av. Independência", numero: "720", complemento: "", bairro: "Alto", cidade: "Piracicaba", uf: "SP", cep: "13419-160", cnpj: "12.345.678/0007-07" },
          ],
        },
        {
          branch: "AYUMI",
          units: [
            { idfilial: 8, endereco: "Av. Paulista", numero: "1200", complemento: "", bairro: "Bela Vista", cidade: "São Paulo", uf: "SP", cep: "01310-100", cnpj: "12.345.678/0001-99" },
            { idfilial: 9, endereco: "Rua Vergueiro", numero: "2350", complemento: "Loja 1", bairro: "Vila Mariana", cidade: "São Paulo", uf: "SP", cep: "04102-000", cnpj: "12.345.678/0008-08" },
          ],
        },
        {
          branch: "BANDEIRAS",
          units: [
            { idfilial: 10, endereco: "Av. John Boyd Dunlop", numero: "3900", complemento: "", bairro: "Jardim Ipaussurama", cidade: "Campinas", uf: "SP", cep: "13060-803", cnpj: "12.345.678/0009-09" },
          ],
        },
        {
          branch: "BARONESA",
          units: [
            { idfilial: 11, endereco: "Rua dos Pinheiros", numero: "450", complemento: "Loja 1", bairro: "Pinheiros", cidade: "São Paulo", uf: "SP", cep: "05422-000", cnpj: "12.345.678/0002-80" },
          ],
        },
        {
          branch: "BOA",
          units: [
            { idfilial: 12, endereco: "Av. Ibirapuera", numero: "2100", complemento: "", bairro: "Moema", cidade: "São Paulo", uf: "SP", cep: "04028-001", cnpj: "98.765.432/0001-10" },
            { idfilial: 13, endereco: "Av. Jundiaí", numero: "910", complemento: "", bairro: "Anhangabaú", cidade: "Jundiaí", uf: "SP", cep: "13208-051", cnpj: "98.765.432/0002-20" },
          ],
        },
        {
          branch: "BOM VIZINHO",
          units: [
            { idfilial: 14, endereco: "Av. General Carneiro", numero: "1150", complemento: "", bairro: "Cerrado", cidade: "Sorocaba", uf: "SP", cep: "18043-000", cnpj: "12.345.678/0010-10" },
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
