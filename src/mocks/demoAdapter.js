import { DEMO_MARCAS, DEMO_TOKEN, loadDemoState, saveDemoState } from "./demoData";

const delay = (ms = 240) => new Promise((resolve) => setTimeout(resolve, ms));

const modalBase64Cache = new Map();

const loadGameModalBase64 = async (filename) => {
  if (modalBase64Cache.has(filename)) {
    return modalBase64Cache.get(filename);
  }
  const res = await fetch(`/images/game/${filename}`);
  const buffer = await res.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);
  modalBase64Cache.set(filename, base64);
  return base64;
};

const ok = (config, data) => ({
  data: { success: true, data },
  status: 200,
  statusText: "OK",
  headers: {},
  config,
});

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
};

const buildCouponResponse = (state) => {
  const totalValor = Number(
    state.cupons.reduce((acc, c) => acc + Number(c.valor_total || 0), 0).toFixed(2)
  );
  const saldoMeta = Number((totalValor % 100).toFixed(2));
  const totalProdutosParticipantes = state.cupons.reduce(
    (acc, c) =>
      acc +
      (c.produtos || [])
        .filter((p) => !p.acelerador)
        .reduce((sum, p) => sum + Number(p.quantidade || 1), 0),
    0
  );
  const totalProdutosImpulsionadores = state.cupons.reduce(
    (acc, c) =>
      acc +
      (c.produtos || [])
        .filter((p) => p.acelerador)
        .reduce((sum, p) => sum + Number(p.quantidade || 1), 0),
    0
  );
  const sorte = state.cupons.flatMap((c) => c.numeros_da_sorte || []);
  return {
    cupons: state.cupons,
    saldo: {
      saldo: saldoMeta,
      produto_participante_saldo: totalProdutosParticipantes % 2,
      produto_impulsionador_saldo: totalProdutosImpulsionadores > 0 ? 1 : 0,
      chances: state.chances_disponiveis,
      cupons_cadastrados: state.cupons.length,
      jogadas: state.awards.length,
    },
    sorte,
    valor_total_pedidos: totalValor,
  };
};

export const demoAdapter = async (config) => {
  await delay();

  const method = (config.method || "get").toLowerCase();
  const rawUrl = config.url || "";
  const [path] = rawUrl.split("?");
  const body = parseBody(config.data);
  const state = loadDemoState();

  // Campanha
  if (method === "get" && path === "/campaign") {
    return ok(config, state.campaign);
  }

  // Login - verificação de documento
  if (method === "get" && path === "/login") {
    return ok(config, { cadastrado: true, precadastrado: null });
  }

  // Login - autenticação
  if (method === "post" && path === "/login") {
    return ok(config, { cadastrado: true, token: DEMO_TOKEN });
  }

  // Recuperação de senha
  if (method === "post" && path === "/recovery") {
    return ok(config, state.user.email);
  }

  if (method === "put" && path === "/password") {
    return ok(config, { message: "Senha atualizada com sucesso (modo demo)." });
  }

  // Usuário
  if (method === "get" && path === "/user") {
    return ok(config, state.user);
  }

  if (method === "post" && path === "/user") {
    state.user = { ...state.user, ...body };
    saveDemoState(state);
    return ok(config, { token: DEMO_TOKEN, user: state.user });
  }

  if (method === "put" && path === "/user") {
    state.user = { ...state.user, ...body };
    saveDemoState(state);
    return ok(config, state.user);
  }

  if (method === "delete" && path === "/user") {
    localStorage.removeItem("token");
    return ok(config, { deleted: true });
  }

  // Cupons / Compras
  if (method === "get" && path === "/coupon") {
    return ok(config, buildCouponResponse(state));
  }

  if (method === "post" && path === "/coupon") {
    const codigo = String(body.codigo || "").replace(/\D/g, "") || "35261212345678000199650010009999991000999999";
    const numeroSorte = `042-${Math.floor(10000 + Math.random() * 89999)}`;
    const hojeIso = new Date().toISOString().slice(0, 10);
    const novoCupom = {
      id_pedido: Date.now(),
      numero_cupom: codigo.slice(-9),
      codigo,
      chave_acesso: codigo,
      dt_emissao: hojeIso,
      data_compra: hojeIso,
      data_cadastro: new Date().toISOString().replace("T", " ").slice(0, 19),
      valor_total: "120.00",
      valor_produtos_participantes: 120.0,
      status: "Aprovado",
      nome_filial: "Supermercado Exemplo - Demo",
      nome_loja: "Supermercado Exemplo - Demo",
      cnpj_filial: "12345678000199",
      total_produtos_participantes: 2,
      total_produtos_impulsionadores: 1,
      num_sorte: 1,
      produtos: [
        { nome: "Produto Participante Demo", quantidade: 2, valor: 75.0, acelerador: false },
        { nome: "Produto Acelerador Demo", quantidade: 1, valor: 45.0, acelerador: true },
      ],
      numeros_da_sorte: [numeroSorte],
    };

    state.cupons = [novoCupom, ...state.cupons];
    state.chances_disponiveis += 1;
    saveDemoState(state);

    return ok(config, {
      message: "Cupom cadastrado com sucesso! Você ganhou +1 chance na gamificação.",
      cupom: novoCupom,
    });
  }

  // Prêmios
  if (method === "get" && path === "/award") {
    return ok(config, state.awards);
  }

  // Gamificação
  if (method === "get" && path === "/game") {
    return ok(config, { chances_disponiveis: state.chances_disponiveis });
  }

  if (method === "post" && path === "/game") {
    if (state.chances_disponiveis <= 0) {
      const modal = await loadGameModalBase64("loose.png");
      return ok(config, { chances_disponiveis: 0, premio: false, modal });
    }

    state.chances_disponiveis -= 1;
    const fila = Array.isArray(state.game_results) ? state.game_results : [];
    let valorPremio;
    if (fila.length > 0) {
      valorPremio = fila.shift();
      state.game_results = fila;
    } else {
      const ciclo = ["100", false, "300", false, "500"];
      valorPremio = ciclo[(state.game_plays || 0) % ciclo.length];
    }
    state.game_plays = (state.game_plays || 0) + 1;

    const premiado = Boolean(valorPremio);
    if (premiado) {
      state.awards = [
        { desc_premio: String(valorPremio), nome: `Vale-compras R$ ${valorPremio}` },
        ...state.awards,
      ];
    }
    saveDemoState(state);

    const modalFile = premiado ? `${valorPremio}.png` : "loose.png";
    const modal = await loadGameModalBase64(modalFile);

    return ok(config, {
      chances_disponiveis: state.chances_disponiveis,
      premio: premiado ? Date.now() : false,
      premiado,
      valor: valorPremio || null,
      modal,
    });
  }

  // Ganhadores
  if (method === "get" && path === "/winner") {
    return ok(config, state.winners);
  }

  if (method === "get" && path === "/winner-instant") {
    return ok(config, state.winnersInstant);
  }

  // Catálogo público
  if (method === "get" && path === "/products") {
    return ok(config, state.products);
  }

  if (method === "get" && path === "/branches") {
    return ok(config, state.branches);
  }

  if (method === "get" && path === "/filiais") {
    const filiais = state.branches.branches.flatMap((b) =>
      b.units.map((u) => ({ ...u, rede: b.branch }))
    );
    return ok(config, filiais);
  }

  if (method === "get" && path === "/marcas") {
    return ok(config, state.marcas || DEMO_MARCAS);
  }

  if (method === "get" && path === "/faq") {
    return ok(config, state.faq);
  }

  if (method === "post" && path === "/sac") {
    return ok(config, { message: "Mensagem enviada com sucesso (modo demo)." });
  }

  return ok(config, {});
};
