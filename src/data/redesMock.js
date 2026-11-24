// Dados de EXEMPLO para desenvolvimento local, quando GET /branches não responde.
// Só é carregado em `npm run dev` (import dinâmico atrás de import.meta.env.DEV) — não entra no build.
// Formato igual ao do back (readBranchesService, back-hml): { branches: [{ branch, units: [...] }] }.

const cidades = [
  ["Campinas", "SP", "Cambuí"],
  ["São José do Rio Preto", "SP", "Redentora"],
  ["Ribeirão Preto", "SP", "Jardim Botânico"],
  ["Santos", "SP", "Gonzaga"],
  ["Sorocaba", "SP", "Centro"],
  ["Bauru", "SP", "Vila Universitária"],
];

const redes = [
  "3 JOTA", "ACHEI", "ALDER", "AMOR E CUIDADO", "ANTUNES", "AO FIEL BARATEIRO",
  "ASP", "ATACAREJO", "AVANTE", "AYUMI", "BANDEIRANTE BURITAMA", "BANDEIRAS",
  "BARONESA", "BARRACÃO", "BEIRA RIO", "BELA DORO REDE VALE MAIS", "BOA ESPERANÇA", "BOM VIZINHO",
  // Volume parecido com o real (centenas) para testar o carregamento em lotes; sem imagem → "indisponível".
  ...Array.from({ length: 102 }, (_, i) => `REDE EXEMPLO ${String(i + 1).padStart(3, "0")}`),
];

export const redesMock = {
  branches: redes.map((branch, i) => ({
    branch,
    units: Array.from({ length: 1 + (i % 4) }, (_, j) => {
      const [cidade, uf, bairro] = cidades[(i + j) % cidades.length];
      return {
        idfilial: `${i}-${j}`,
        endereco: `Av. ${["Brasil", "Paulista", "das Flores", "Independência"][j % 4]}`,
        numero: String(100 + i * 7 + j),
        complemento: "",
        bairro,
        cidade,
        uf,
        cep: `1${String(3000 + i * 11 + j).padStart(4, "0")}-000`,
        cnpj: `00.000.000/000${j + 1}-${String(i).padStart(2, "0")}`,
      };
    }),
  })),
};
