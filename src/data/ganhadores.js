// Adaptador de /winner-instant e /winner: único ponto que conhece o formato da API (formato da API → formato da tela).
// Contrato lido do SQL do back (src/models/premio.php) e de resposta real (o Swagger não descreve os campos).

const PREMIO_FINAL = "20000"; // nome_premio do prêmio final (R$ 250 mil): regra herdada do front anterior — a confirmar com o back (MC27)
const MINUSCULAS = new Set(["de", "da", "do", "dos", "das", "e"]);

// A API manda "CONCEIçãO", "ANDré": caixa misturada. Normaliza para "Conceição", "André".
export const nomeProprio = (texto = "") =>
  String(texto)
    .trim()
    .toLocaleLowerCase("pt-BR")
    .split(/\s+/)
    .map((p, i) =>
      i > 0 && MINUSCULAS.has(p) ? p : p.charAt(0).toLocaleUpperCase("pt-BR") + p.slice(1),
    )
    .join(" ");

// "2026-01-28 19:57:50" | "2026-02-14" → "28/01/2026"
export const formatarData = (data) => {
  if (!data) return "";
  const d = new Date(String(data).replaceAll("-", "/"));
  return Number.isNaN(d.getTime()) ? String(data) : d.toLocaleDateString("pt-BR");
};

// desc_premio chega só como número ("100", "200", "400", "500")
const formatarPremio = (desc) =>
  /^\d+$/.test(String(desc ?? "").trim()) ? `R$ ${String(desc).trim()}` : String(desc ?? "");

const maisNovosPrimeiro = (a, b) => String(b._ordem).localeCompare(String(a._ordem));

export const adaptarInstantaneos = (lista = []) =>
  lista
    .map((g) => ({
      _ordem: g.dt_saida_premio ?? "",
      data: formatarData(g.dt_saida_premio),
      nome: nomeProprio(g.nome),
      cpf: g.numero_documento,
      premio: formatarPremio(g.desc_premio),
      loja: g.nome_fantasia,
    }))
    .sort(maisNovosPrimeiro)
    .map(({ _ordem, ...item }, i) => ({ id: `i-${i}`, ...item }));

export const adaptarSorteio = (lista = [], final = false) =>
  lista
    .filter((g) => (String(g.nome_premio) === PREMIO_FINAL) === final)
    .map((g) => ({
      _ordem: g.dt_premio ?? "",
      data: formatarData(g.dt_premio),
      nome: nomeProprio(g.nome),
      cpf: g.numero_documento,
      sorte: g.numero_da_sorte,
    }))
    .sort(maisNovosPrimeiro)
    .map(({ _ordem, ...item }, i) => ({ id: `s-${i}`, ...item }));
