// Redes participantes — ÚNICO ponto que conhece o formato da API (GET /branches, público).
// Contrato: back-hml → docs/openapi.yaml (BranchGroup). A página só enxerga o formato devolvido por adaptarRedes():
//   [{ branch: string, units: [{ idfilial, endereco, numero, complemento, bairro, cidade, uf, cep, cnpj }] }]
// Dados reais (conferidos em 25/11/2026 contra o back local): campos sempre string, mas com espaços sobrando
// (uf "SP " ), vazios (complemento, às vezes cep/endereco) e o MESMO nome de rede em mais de um grupo
// (FRATES, MAGNÂNIMO, LEAL DO VALE) — o que quebrava a key do card e a imagem. O adaptador limpa e junta.
import api from "./api";

const texto = (v) => String(v ?? "").replace(/\s+/g, " ").trim();

export const adaptarRedes = (resposta) => {
  const grupos = Array.isArray(resposta?.branches) ? resposta.branches : [];
  const porNome = new Map();

  for (const grupo of grupos) {
    const nome = texto(grupo?.branch);
    if (!nome) continue;
    const rede = porNome.get(nome) ?? { branch: nome, units: [] };
    for (const u of Array.isArray(grupo.units) ? grupo.units : []) {
      rede.units.push({
        idfilial: u.idfilial,
        endereco: texto(u.endereco),
        numero: texto(u.numero),
        complemento: texto(u.complemento),
        bairro: texto(u.bairro),
        cidade: texto(u.cidade),
        uf: texto(u.uf).toUpperCase(),
        cep: texto(u.cep),
        cnpj: texto(u.cnpj),
      });
    }
    porNome.set(nome, rede);
  }

  // rede sem nenhuma unidade não tem o que mostrar no detalhe
  return [...porNome.values()].filter((r) => r.units.length > 0);
};

// Busca as redes. Em erro: em `npm run dev` cai no mock (marcado como exemplo); em produção PROPAGA o erro
// (a página mostra a mensagem de falha, em vez de uma lista vazia que parece "sem redes").
export const buscarRedes = async () => {
  try {
    return { redes: adaptarRedes(await api.get("/branches")), exemplo: false };
  } catch (erro) {
    console.error("Erro ao buscar redes:", erro);
    if (import.meta.env.DEV) {
      const { redesMock } = await import("../data/redesMock.js");
      return { redes: adaptarRedes(redesMock), exemplo: true };
    }
    throw erro;
  }
};
