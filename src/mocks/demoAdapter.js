import { DEMO_TOKEN, loadDemoState, saveDemoState } from "./demoData";

const delay = (ms = 240) => new Promise((resolve) => setTimeout(resolve, ms));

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
  const totalValor = state.cupons.reduce((acc, c) => acc + Number(c.valor_total || 0), 0);
  const sorte = state.cupons.flatMap((c) => c.numeros_da_sorte || []);
  return {
    cupons: state.cupons,
    saldo: {
      saldo: totalValor,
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
    const codigo = String(body.codigo || "").replace(/\D/g, "") || "35261200000000000000650010009999991000999999";
    const numeroSorte = `042-${Math.floor(10000 + Math.random() * 89999)}`;
    const novoCupom = {
      id_pedido: Date.now(),
      numero_cupom: codigo.slice(-9),
      chave_acesso: codigo,
      data_compra: new Date().toISOString().slice(0, 10),
      data_cadastro: new Date().toISOString().replace("T", " ").slice(0, 19),
      valor_total: 120.0,
      valor_produtos_participantes: 120.0,
      status: "Aprovado",
      nome_loja: "Supermercado Exemplo - Demo",
      produtos: [
        { nome: "Produto Participante Demo", quantidade: 2, valor: 120.0, acelerador: true },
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
      return ok(config, { chances_disponiveis: 0, premiado: false });
    }

    state.chances_disponiveis -= 1;
    const premiado = state.chances_disponiveis % 2 === 0;
    const valorPremio = premiado ? "200" : null;

    if (premiado) {
      state.awards = [{ desc_premio: valorPremio, nome: `Vale-compras R$ ${valorPremio}` }, ...state.awards];
    }
    saveDemoState(state);

    return ok(config, {
      chances_disponiveis: state.chances_disponiveis,
      premiado,
      premio: valorPremio,
      valor: valorPremio,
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
    return ok(config, []);
  }

  if (method === "get" && path === "/faq") {
    return ok(config, state.faq);
  }

  if (method === "post" && path === "/sac") {
    return ok(config, { message: "Mensagem enviada com sucesso (modo demo)." });
  }

  return ok(config, {});
};
