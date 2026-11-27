import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import api from "../services/api.js";
import { Animation } from "../data/Animation.jsx";
import { Title } from "../Components/Title.jsx";
import { Loading } from "../Components/Loading.jsx";
import { adaptarInstantaneos, adaptarSorteio } from "../data/ganhadores.js";

// Mock só em dev (arquivo local, fora do repositório): em produção o glob é vazio e nada entra no build.
const mocks = import.meta.env.DEV
  ? import.meta.glob("../data/ganhadoresMock.js")
  : {};

const normalizar = (texto = "") =>
  String(texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const SetaIcone = ({ aberta }) => (
  <svg
    className={`ganhadores-seta shrink-0 group-hover:scale-125 ${aberta ? "rotate-180" : ""}`}
    width="15"
    height="9"
    viewBox="0 0 15.1 8.4"
    fill="none"
    aria-hidden="true"
  >
    <path d="M0 0h15.1L7.55 8.4z" fill="#FFEB8B" />
  </svg>
);

const LupaIcone = () => (
  <svg
    className="shrink-0 text-pri-700"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="2" />
    <path d="M11.8 11.8 17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// colunas de cada tabela (desktop); no mobile a linha vira 3 linhas de texto empilhadas
const COLUNAS = {
  instantaneo: ["Data", "Nome", "CPF", "Prêmio", "Loja"],
  sorteio: ["Data", "Nome", "CPF", "N da Sorte"],
};
const CABECALHO_MOBILE = {
  instantaneo: ["Data", "Nome - CPF", "Prêmio - Loja"],
  sorteio: ["Data", "Nome - CPF", "Número da Sorte"],
};

const Linha = memo(({ item, tipo, indice }) => {
  const celulas =
    tipo === "instantaneo"
      ? [item.data, item.nome, item.cpf, item.premio, item.loja]
      : [item.data, item.nome, item.cpf, item.sorte];
  const mobile =
    tipo === "instantaneo"
      ? [item.data, `${item.nome} - ${item.cpf}`, `${item.premio} - ${item.loja}`]
      : [item.data, `${item.nome} - ${item.cpf}`, item.sorte];

  return (
    <motion.li
      className="ganhadores-linha list-none transition-colors duration-150 md:hover:bg-neon/40"
      initial={indice < 8 ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: indice < 8 ? indice * 0.02 : 0 }}
    >
      <div
        className="hidden md:grid text-center text-pri-700 text-base"
        style={{ gridTemplateColumns: `repeat(${celulas.length}, minmax(0, 1fr))` }}
      >
        {celulas.map((c, i) => (
          <span
            key={i}
            className="ganhadores-celula flex min-h-[33px] items-center justify-center break-words px-2.5 py-1.5 text-center leading-tight"
          >
            {c}
          </span>
        ))}
      </div>
      <p className="md:hidden flex flex-col items-center justify-center text-center text-pri-700 p-2.5 min-h-[65px] text-[14px] leading-[1.1] break-words">
        {mobile.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </p>
    </motion.li>
  );
});

const LOTE = 50; // listas grandes (milhares de instantâneos): renderiza em lotes ao rolar

const Tabela = ({ tipo, itens }) => {
  const colunas = COLUNAS[tipo];
  const [limite, setLimite] = useState(LOTE);
  const corpo = useRef(null);
  useEffect(() => {
    setLimite(LOTE);
    if (corpo.current) corpo.current.scrollTop = 0;
  }, [itens]);
  const aoRolar = (e) => {
    const el = e.currentTarget;
    if (limite < itens.length && el.scrollHeight - el.scrollTop - el.clientHeight < 200)
      setLimite((l) => l + LOTE);
  };
  return (
    <div className="ganhadores-tabela" role="table" aria-label="Lista de ganhadores">
      <div
        role="row"
        className="hidden md:grid bg-pri-700/70 backdrop-blur-lg shadow-cont-sec text-acc-500 font-title text-[18px] text-center"
        style={{ gridTemplateColumns: `repeat(${colunas.length}, minmax(0, 1fr))` }}
      >
        {colunas.map((c) => (
          <span role="columnheader" key={c} className="p-4">
            {c}
          </span>
        ))}
      </div>
      <div
        role="row"
        className="md:hidden flex flex-col gap-2 p-2 bg-pri-700/70 backdrop-blur-lg text-acc-500 font-title text-[18px] text-center"
      >
        {CABECALHO_MOBILE[tipo].map((c) => (
          <span role="columnheader" key={c}>
            {c}
          </span>
        ))}
      </div>
      <ul
        role="rowgroup"
        className="ganhadores-tabela-corpo relative z-10 m-0 p-0"
        ref={corpo}
        onScroll={aoRolar}
      >
        {itens.slice(0, limite).map((item, i) => (
          <Linha key={item.id} item={item} tipo={tipo} indice={i} />
        ))}
      </ul>
    </div>
  );
};

const Caixa = ({ erro = false, onTentarDeNovo, delay = 0, id, titulo, subtitulo, aberta, onToggle, tipo, itens, carregando }) => {
  const [busca, setBusca] = useState("");
  const [jaAbriu, setJaAbriu] = useState(aberta);
  const primeiraRender = useRef(true);
  useEffect(() => {
    if (aberta) setJaAbriu(true);
    primeiraRender.current = false;
  }, [aberta]);
  const buscaAdiada = useDeferredValue(busca);

  const indice = useMemo(
    () => itens.map((i) => ({ i, k: normalizar(`${i.nome} ${i.cpf}`) })),
    [itens],
  );
  const filtrados = useMemo(() => {
    const q = normalizar(buscaAdiada.trim());
    return q ? indice.filter((x) => x.k.includes(q)).map((x) => x.i) : itens;
  }, [indice, itens, buscaAdiada]);

  const vazio = !carregando && !erro && itens.length === 0;
  const mostrarSubtitulo = subtitulo && (tipo === "sorteio" || vazio);

  return (
    <motion.section
      {...Animation(delay)}
      aria-labelledby={`${id}-titulo`}
      className="ganhadores-caixa relative flex w-full flex-col rounded-xl bg-cont-bg-sec backdrop-blur-lg shadow-cont-sec before:bg-stroke-before before:rounded-xl px-4 py-6 md:p-8 text-center"
    >
      <div className="flex flex-col gap-4">
        <h2 className="m-0">
          <button
            type="button"
            id={`${id}-titulo`}
            aria-expanded={aberta}
            aria-controls={`${id}-painel`}
            onClick={onToggle}
            className="flex w-full cursor-pointer items-center justify-center gap-[15px] bg-transparent text-neon font-title ganhadores-caixa-titulo transition-colors duration-150 hover:text-acc-500 focus-visible:outline-2 focus-visible:outline-acc-500 group"
          >
            <span className="flex-1">{titulo}</span>
            <SetaIcone aberta={aberta} />
          </button>
        </h2>
        {mostrarSubtitulo && (
          <motion.p
            key={String(aberta)}
            className="ganhadores-subtitulo m-0 text-white"
            initial={primeiraRender.current ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
          >
            {subtitulo}
          </motion.p>
        )}
      </div>

      <motion.div
        id={`${id}-painel`}
        initial={false}
        animate={{ height: aberta ? "auto" : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ overflow: "hidden" }}
        aria-hidden={!aberta}
        inert={!aberta}
      >
        {jaAbriu && !vazio && erro && (
          <div className="flex flex-col items-center gap-4 pt-6 md:pt-8" role="alert">
            <p className="m-0 text-white">Não foi possível carregar os ganhadores agora.</p>
            <button
              type="button"
              onClick={onTentarDeNovo}
              className="cursor-pointer rounded-lg bg-white px-4 py-2 font-title text-pri-700"
            >
              Tentar novamente
            </button>
          </div>
        )}
        {jaAbriu && !vazio && !erro && (
          <div className="flex flex-col gap-6 pt-6 md:gap-8 md:pt-8">
            {(carregando || itens.length > 0) && (
              <label className="ganhadores-busca flex h-[38px] items-center gap-2.5 px-4">
                <span className="sr-only">Busque por nome ou CPF</span>
                <LupaIcone />
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Busque por nome ou CPF"
                  className="h-full w-full min-w-0 bg-transparent text-base text-pri-700 outline-none"
                />
              </label>
            )}
            {carregando ? (
              <Loading className="p-2" classNameIcon="!w-4 !h-4" />
            ) : filtrados.length === 0 ? (
              <motion.p {...Animation(0)} className="m-0 rounded-2xl bg-white py-6 text-pri-700">
                Nenhum resultado encontrado.
              </motion.p>
            ) : (
              <Tabela tipo={tipo} itens={filtrados} />
            )}
          </div>
        )}
      </motion.div>
    </motion.section>
  );
};

// ---- dados: /winner-instant (caixa 1) e /winner (caixas 2 e 3); formato da API só em ../data/ganhadores.js ----
const usarGanhadores = (chave, rota, adaptar) =>
  useQuery({
    queryKey: ["ganhadores", rota],
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      try {
        return await api.get(rota);
      } catch (erro) {
        const mock = Object.values(mocks)[0];
        if (!mock) throw erro;
        return (await mock())[chave] ?? [];
      }
    },
    select: (lista) => adaptar(Array.isArray(lista) ? lista : []),
  });

export const Ganhadores = () => {
  // uma caixa aberta por vez; a primeira começa aberta
  const [aberta, setAberta] = useState("instantaneo");
  const alternar = (id) => setAberta((atual) => (atual === id ? null : id));

  const instantaneos = usarGanhadores("instantaneo", "/winner-instant", adaptarInstantaneos);
  const mensal = usarGanhadores("sorteio", "/winner", (l) => adaptarSorteio(l, false));
  const final = usarGanhadores("sorteio", "/winner", (l) => adaptarSorteio(l, true));

  return (
    <section id="ganhadores" className="main-internas ganhadores">
      <Title
        titleImg="/images/titles/ganhadores.webp"
        alt="Ganhadores"
        className="!w-[277px] !h-[96.4px] md:!w-[462px] md:!h-[120.4px] !max-w-none object-contain"
      />

      <div className="ganhadores-lista">
        <Caixa
          id="gan-instantaneo"
          delay={0.2}
          titulo="prêmios instantâneos"
          subtitulo="Aguarde a divulgação dos ganhadores."
          tipo="instantaneo"
          aberta={aberta === "instantaneo"}
          onToggle={() => alternar("instantaneo")}
          itens={instantaneos.data ?? []}
          carregando={instantaneos.isLoading}
          erro={instantaneos.isError}
          onTentarDeNovo={() => instantaneos.refetch()}
        />
        <Caixa
          id="gan-mensal"
          delay={0.4}
          titulo="r$ 10 mil"
          subtitulo={
            <>
              Os sorteios dos prêmios serão realizados nos dias{" "}
              <strong className="text-acc-500">
                07, 14, 21, e 28 de fevereiro; 07, 14, 21, e 28 de março
              </strong>{" "}
              e <strong className="text-acc-500">04 de abril</strong>.
            </>
          }
          tipo="sorteio"
          aberta={aberta === "mensal"}
          onToggle={() => alternar("mensal")}
          itens={mensal.data ?? []}
          carregando={mensal.isLoading}
          erro={mensal.isError}
          onTentarDeNovo={() => mensal.refetch()}
        />
        <Caixa
          id="gan-final"
          delay={0.6}
          titulo="r$ 250 mil"
          subtitulo={
            <>
              O sorteio do prêmio final será realizado no dia{" "}
              <span className="text-acc-500">14 de abril</span>.
            </>
          }
          tipo="sorteio"
          aberta={aberta === "final"}
          onToggle={() => alternar("final")}
          itens={final.data ?? []}
          carregando={final.isLoading}
          erro={final.isError}
          onTentarDeNovo={() => final.refetch()}
        />
      </div>
    </section>
  );
};
