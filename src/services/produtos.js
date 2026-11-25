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

export const adaptarProdutos = (resposta) => {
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

// Busca os produtos. Em erro: em `npm run dev` cai no mock (marcado como exemplo); em produção PROPAGA o erro
// (a página mostra a falha com "tentar de novo", em vez de uma lista vazia que parece "sem resultados").
export const buscarProdutos = async () => {
  try {
    return { produtos: adaptarProdutos(await api.get("/products")), exemplo: false };
  } catch (erro) {
    console.error("Erro ao buscar produtos:", erro);
    if (import.meta.env.DEV) {
      const { produtosMock } = await import("../data/produtosMock.js");
      return { produtos: adaptarProdutos(produtosMock), exemplo: true };
    }
    throw erro;
  }
};
