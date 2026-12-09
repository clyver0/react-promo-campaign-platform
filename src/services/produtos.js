// Produtos participantes — ÚNICO ponto que conhece o formato da API (GET /products, público).
// Contrato: back-hml → docs/openapi.yaml (ProductItem). O Swagger NÃO lista `img` nem `imgBrand`, mas a API os devolve
// (opcionais). A página só enxerga o formato devolvido por adaptarProdutos():
//   [{ id_produto, categoria, marca, produto, ean, produto_participante, acelerador, img|null, busca }]
// Dados reais (conferidos em 25/11/2026 contra o back local, 2766 produtos): nomes com espaço duplo (63), marcas
// repetidas só por caixa/acento ("Modess"/"MODESS", 15 pares), 1696 sem foto (campo ausente), 1 EAN repetido (marcas
// diferentes). O adaptador limpa tudo isso; o back não é alterado.
import api from "./api";

const texto = (v) => String(v ?? "").replace(/\s+/g, " ").trim();

// Chave sem acento e sem caixa: usada na busca e para juntar marcas iguais
export const semAcento = (v) =>
  texto(v)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Chave para comparar marca de URL com marca da API: sem acento, caixa, hífen, espaço ou apóstrofo
// ("del-valle-kapo" = "Del Valle Kapo", "jack-daniels" = "Jack Daniel's").
export const chaveMarca = (v) => semAcento(v).replace(/[^a-z0-9]/g, "");

export const adaptarProdutos =(resposta) => {
  const lista = Array.isArray(resposta) ? resposta : [];

  // Nome de exibição de cada marca: a variante mais frequente (empate: a primeira vista)
  const variantes = new Map(); // chave -> Map(nome -> contagem)
  for (const p of lista) {
    const nome = texto(p?.marca);
    if (!nome) continue;
    const chave = semAcento(nome);
    const m = variantes.get(chave) ?? new Map();
    m.set(nome, (m.get(nome) ?? 0) + 1);
    variantes.set(chave, m);
  }
  const nomeMarca = new Map(
    [...variantes].map(([chave, m]) => [chave, [...m].sort((a, b) => b[1] - a[1])[0][0]]),
  );

  return lista
    .filter((p) => texto(p?.produto) && texto(p?.ean))
    .map((p) => {
      const produto = texto(p.produto);
      const ean = texto(p.ean);
      const marca = nomeMarca.get(semAcento(p.marca)) ?? "";
      const participante = texto(p.produto_participante).toUpperCase();
      return {
        id_produto: p.id_produto,
        categoria: texto(p.categoria),
        marca,
        produto,
        ean,
        produto_participante: participante,
        acelerador: participante === "I",
        img: texto(p.img) || null,
        busca: semAcento(`${produto} ${ean} ${marca}`),
      };
    });
};

const compararTexto = (a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" });

// Seleciona até `limite` produtos impulsionadores (acelerador + com imagem), intercalando por marca em ordem
// alfabética (round-robin) e ordenando os produtos de cada marca alfabeticamente, sem nunca repetir a mesma marca
// em sequência.
export const selecionarProdutosImpulsionadores = (produtos, limite = 50) => {
  const lista = Array.isArray(produtos) ? produtos : [];
  const porMarca = new Map();

  for (const item of lista) {
    if (!item?.acelerador || !item?.img || !item?.marca) continue;
    const chave = chaveMarca(item.marca);
    if (!chave) continue;

    let grupo = porMarca.get(chave);
    if (!grupo) {
      grupo = { chave, marca: item.marca, itens: [] };
      porMarca.set(chave, grupo);
    }
    grupo.itens.push(item);
  }

  const gruposPorMarca = [...porMarca.values()].sort((a, b) => compararTexto(a.marca, b.marca));
  for (const grupo of gruposPorMarca) {
    grupo.itens.sort((a, b) => compararTexto(a.produto, b.produto));
  }

  const resultado = [];
  let ultimaChave = null;
  let rodada = 0;

  while (resultado.length < limite) {
    let adicionouNaRodada = false;

    for (const grupo of gruposPorMarca) {
      if (resultado.length >= limite) break;
      if (rodada >= grupo.itens.length) continue;
      if (grupo.chave === ultimaChave) return resultado;

      resultado.push(grupo.itens[rodada]);
      ultimaChave = grupo.chave;
      adicionouNaRodada = true;
    }

    if (!adicionouNaRodada) break;
    rodada += 1;
  }

  return resultado;
};

// Busca os produtos. Em erro PROPAGA o erro (a página mostra a falha com "tentar de novo", em vez de uma lista vazia
// que parece "sem resultados").
export const buscarProdutos = async () => {
  try {
    return { produtos: adaptarProdutos(await api.get("/products")) };
  } catch (erro) {
    console.error("Erro ao buscar produtos:", erro);
    throw erro;
  }
};
