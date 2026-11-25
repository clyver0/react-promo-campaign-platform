import { memo, useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { FaArrowLeftLong, FaChevronDown } from "react-icons/fa6";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Title } from "../Components/Title";
import { Button } from "../Components/Button";
import { Loading } from "../Components/Loading";
import { VoltarAoTopo } from "../Components/VoltarAoTopo";
import { Animation } from "../data/Animation";
import { buscarRedes } from "../services/redes";

// Lista longa (centenas de redes): os cards são montados em lotes conforme a rolagem. O próximo lote entra
// bem antes do fim da tela (MARGEM_PRE_CARGA), para o usuário não perceber. A busca continua valendo para TODAS
// as redes (os dados vêm inteiros do GET /branches; só a renderização é em lotes).
const LOTE = 24; // 4 fileiras de 6 no desktop, 12 fileiras de 2 no celular
const MARGEM_PRE_CARGA = "1200px 0px";

// Animações curtas (MotionConfig reducedMotion="user" desliga movimento para quem pede "reduzir movimento").
const SUAVE = [0.22, 1, 0.36, 1];
const animCard = (i, base = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.12 } },
  // cascata por coluna (até 6), para a fileira entrar da esquerda para a direita
  transition: { duration: 0.3, ease: SUAVE, delay: base + (i % 6) * 0.04 },
});

// Posição no documento ignorando transform (as entradas animam com translateY)
const topoNoDocumento = (el) => {
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
};

// Layout: Figma "mc-27" → Desk/Mob - Home e páginas públicas → produtos-participantes
// (lista 30123:6327 / 30123:6746, detalhe 30123:6428 / 30123:6817). Extração em 2026/figma/redes-participantes.

const normalizar = (v) =>
  String(v ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

// Campos da unidade em que a busca procura (Figma: "cidade, UF, bairro, rua ou nome da unidade").
// Não há "nome da unidade" no back: a unidade é exibida como "Unidade <bairro>".
const textoUnidade = (u) =>
  normalizar([u.cidade, u.uf, u.bairro, u.endereco, u.complemento, u.cep].join(" "));

const unidadeCombina = (u, termo) => textoUnidade(u).includes(termo);

const idUnidade = (u) =>
  u.idfilial ?? `${u.cnpj ?? "sem-cnpj"}-${u.cep ?? "sem-cep"}-${u.numero ?? "s-n"}`;

const imagemRede = (nome) => `/images/redes/${nome}.jpg`;

const aoFalharImagem = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = "/images/indisponivel.jpg";
};

// Referência estável enquanto carrega (um [] novo a cada render invalidaria os useMemo de quem usa o hook)
const SEM_REDES = [];

// react-query: a lista de redes quase não muda → 30 min em cache (voltar para a página não busca de novo) e sem refetch ao
// voltar para a aba. Ordenação feita uma vez, dentro do useMemo.
const useRedes = () => {
  const { data: resposta, isLoading, isError, refetch } = useQuery({
    queryKey: ["branches"],
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    queryFn: buscarRedes, // src/services/redes.js: GET /branches + adaptador (único ponto que conhece o formato da API)
  });

  const ordenadas = useMemo(
    () =>
      resposta?.redes
        ? [...resposta.redes].sort((a, b) =>
            a.branch.localeCompare(b.branch, "pt-BR", { sensitivity: "base" }),
          )
        : SEM_REDES,
    [resposta],
  );

  return { redes: ordenadas, carregando: isLoading, erro: isError, recarregar: refetch, exemplo: !!resposta?.exemplo };
};

export const RedesParticipantes = () => {
  const { redes, carregando, erro, recarregar, exemplo } = useRedes();
  const [busca, setBusca] = useState("");
  const [selecionada, setSelecionada] = useState(null);
  // Ficam no pai para sobreviver à ida ao detalhe: ao voltar, a lista reaparece do mesmo tamanho e no mesmo ponto.
  const [qtdVisivel, setQtdVisivel] = useState(LOTE);
  // Ao abrir uma rede, guarda qual card foi clicado e onde ele estava na tela; ao voltar, a lista é
  // reposicionada para o card ficar no mesmo lugar e ele recebe o foco (teclado/leitor de tela não se perdem).
  const ancora = useRef(null);

  const mudarBusca = (valor) => {
    setBusca(valor);
    setQtdVisivel(LOTE);
  };

  // useCallback: referência estável, para o card (memo) não renderizar de novo a cada digitação na busca
  const abrirRede = useCallback((rede, evento) => {
    ancora.current = { nome: rede.branch, topo: evento.currentTarget.getBoundingClientRect().top };
    setSelecionada(rede);
    // "instant": o site tem scroll-behavior: smooth global, que faria a página rolar pela lista inteira
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const voltarParaLista = () => setSelecionada(null);

  useLayoutEffect(() => {
    if (selecionada != null || !ancora.current) return;
    const { nome, topo } = ancora.current;
    ancora.current = null;
    const card = [...document.querySelectorAll(".rede-card")].find((c) => c.dataset.rede === nome);
    if (!card) return;
    window.scrollTo({ top: topoNoDocumento(card) - topo, behavior: "instant" });
    card.focus({ preventScroll: true });
  }, [selecionada]);

  return (
    <MotionConfig reducedMotion="user">
    <section id="redes-participantes" className="main-internas redes relative">
      {exemplo && (
        <p className="redes-aviso-exemplo">Dados de exemplo (API indisponível em dev)</p>
      )}
      <Title
        titleImg="/images/titles/redes-participantes.webp"
        alt="Redes Participantes"
        className="redes-title"
      />

      {selecionada == null ? (
        <RedesLista
          redes={redes}
          carregando={carregando}
          erro={erro}
          recarregar={recarregar}
          busca={busca}
          setBusca={mudarBusca}
          abrirRede={abrirRede}
          qtdVisivel={qtdVisivel}
          setQtdVisivel={setQtdVisivel}
        />
      ) : (
        <RedeDetalhe rede={selecionada} busca={busca} voltar={voltarParaLista} />
      )}

      <VoltarAoTopo focarSeletor={selecionada == null ? "#redes-busca-campo" : undefined} />
    </section>
    </MotionConfig>
  );
};

// memo: ao digitar na busca ou carregar o próximo lote, só os cards novos renderizam (a lista tem centenas de redes)
const RedeCard = memo(function RedeCard({ rede, indice, atraso, abrirRede }) {
  return (
    <motion.li layout="position" {...animCard(indice, atraso)}>
      <button
        type="button"
        className="rede-card"
        data-rede={rede.branch}
        onClick={(e) => abrirRede(rede, e)}
        aria-label={`Ver lojas da rede ${rede.branch}`}
      >
        <span className="rede-card-nome">{rede.branch}</span>
        <img
          className="rede-card-img"
          src={imagemRede(rede.branch)}
          alt=""
          width={144}
          height={144}
          loading="lazy"
          decoding="async"
          onError={aoFalharImagem}
        />
        <span className="rede-card-acao">Ver lojas</span>
      </button>
    </motion.li>
  );
});

const RedesLista = ({ redes, carregando, erro, recarregar, busca, setBusca, abrirRede, qtdVisivel, setQtdVisivel }) => {
  // useDeferredValue: o campo responde na hora; a filtragem de centenas de redes roda em segundo plano
  const termo = normalizar(useDeferredValue(busca));

  // Índice de busca: o texto normalizado de cada rede/unidade é calculado UMA vez (não a cada tecla)
  const indice = useMemo(
    () =>
      redes.map((rede) => ({
        rede,
        nome: normalizar(rede.branch),
        unidades: (rede.units || []).map(textoUnidade),
      })),
    [redes],
  );

  const filtradas = useMemo(() => {
    if (!termo) return redes;
    return indice
      .filter((i) => i.nome.includes(termo) || i.unidades.some((t) => t.includes(termo)))
      .map((i) => i.rede);
  }, [redes, indice, termo]);

  // Na entrada da página os cards esperam o título, o texto e a busca; depois disso (filtro, rolagem) entram sem atraso.
  const [atrasoInicial, setAtrasoInicial] = useState(0.6);
  useEffect(() => {
    const t = setTimeout(() => setAtrasoInicial(0), 1500);
    return () => clearTimeout(t);
  }, []);

  const visiveis = filtradas.slice(0, qtdVisivel);
  const temMais = visiveis.length < filtradas.length;

  // Sentinela no fim da grade: quando chega a MARGEM_PRE_CARGA da tela, monta o próximo lote.
  const sentinela = useRef(null);
  useEffect(() => {
    if (!temMais || !sentinela.current) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setQtdVisivel((q) => q + LOTE),
      { rootMargin: MARGEM_PRE_CARGA },
    );
    obs.observe(sentinela.current);
    return () => obs.disconnect();
  }, [temMais, visiveis.length, setQtdVisivel]);

  return (
    <motion.div
      className="redes-conteudo"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      {/* Mesma animação do título (Animation), em cascata: título → texto → busca → cards → botão */}
      <motion.p className="redes-intro" {...Animation(0.2)}>
        <span className="redes-intro-destaque">
          Apenas as compras feitas nas lojas listadas aqui
        </span>{" "}
        serão válidas para a promoção.
      </motion.p>

      <div className="redes-lista">
        <motion.div className="redes-busca" {...Animation(0.4)}>
          <label htmlFor="redes-busca-campo" className="redes-busca-label">
            Pesquise por cidade, UF, bairro, rua ou nome da unidade
          </label>
          <div className="redes-busca-campo">
            <input
              id="redes-busca-campo"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Digite sua cidade, UF, bairro ou rua, ou o nome da unidade que deseja achar"
              autoComplete="off"
            />
            <FaChevronDown className="redes-busca-icone" aria-hidden="true" />
          </div>
        </motion.div>

        {carregando ? (
          <Loading />
        ) : erro ? (
          <p className="redes-vazio" role="alert">
            Não foi possível carregar as redes agora.{" "}
            <button type="button" className="underline" onClick={() => recarregar()}>
              Tentar de novo
            </button>
          </p>
        ) : redes.length === 0 ? (
          <p className="redes-vazio">Nenhuma rede disponível no momento.</p>
        ) : filtradas.length === 0 ? (
          <p className="redes-vazio">Nenhum resultado encontrado.</p>
        ) : (
          <>
          <ul className="redes-grade">
            {/* popLayout: ao filtrar, quem sai encolhe e some; quem fica desliza para a nova posição */}
            <AnimatePresence mode="popLayout">
            {visiveis.map((rede, i) => (
              <RedeCard key={rede.branch} rede={rede} indice={i} atraso={atrasoInicial} abrirRede={abrirRede} />
            ))}
            </AnimatePresence>
          </ul>
          {temMais && <div ref={sentinela} className="redes-sentinela" aria-hidden="true" />}
          </>
        )}
      </div>

      <motion.div className="redes-rodape" {...Animation()}>
        {/* Texto só no mobile (Figma 30123:6815); o desktop só tem o botão */}
        <p className="redes-aviso">
          <span className="redes-aviso-destaque">Não são todas os produtos que participam da promoção</span>. Apenas os
          produtos nos{" "}
          <Link to="/produtos-participantes/" className="redes-aviso-link">
            produtos participantes
          </Link>
        </p>
        <Button
          link="/produtos-participantes/"
          color="secondary"
          fill="solid"
          icon
          className="redes-botao-produtos"
          childrenClass="md:!w-[262px]"
        >
          {"Produtos\nparticipantes"}
        </Button>
      </motion.div>
    </motion.div>
  );
};

const RedeDetalhe = ({ rede, busca, voltar }) => {
  const termo = normalizar(busca);
  const todas = useMemo(
    () =>
      [...(rede.units || [])].sort((a, b) =>
        (a.bairro ?? "").localeCompare(b.bairro ?? "", "pt-BR", { sensitivity: "base" }),
      ),
    [rede],
  );

  // Se a busca achou a rede por endereço (e não pelo nome), mostra primeiro só as unidades que combinam.
  const filtrarPelaBusca =
    termo && !normalizar(rede.branch).includes(termo) && todas.some((u) => unidadeCombina(u, termo));
  const [verTodas, setVerTodas] = useState(false);
  const unidades = filtrarPelaBusca && !verTodas ? todas.filter((u) => unidadeCombina(u, termo)) : todas;

  const [aberta, setAberta] = useState(() => (unidades[0] ? idUnidade(unidades[0]) : null));

  return (
    <motion.div
      className="rede-detalhe"
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: SUAVE }}
    >
      <button type="button" className="rede-voltar" onClick={voltar}>
        <FaArrowLeftLong aria-hidden="true" /> Voltar
      </button>

      <div className="rede-detalhe-colunas">
        <div className="rede-detalhe-rede">
          <h2 className="rede-detalhe-nome">{rede.branch}</h2>
          <img
            className="rede-detalhe-img"
            src={imagemRede(rede.branch)}
            alt={rede.branch}
            width={202}
            height={202}
            onError={aoFalharImagem}
          />
        </div>

        <div className="rede-detalhe-unidades">
          <h3 className="rede-detalhe-titulo">Unidades</h3>

          {filtrarPelaBusca && (
            <p className="rede-detalhe-filtro">
              {verTodas
                ? `Mostrando todas as ${todas.length} unidades.`
                : `Mostrando ${unidades.length} de ${todas.length} unidades para “${busca.trim()}”.`}{" "}
              <button type="button" onClick={() => setVerTodas(!verTodas)}>
                {verTodas ? "Só as da busca" : "Ver todas"}
              </button>
            </p>
          )}

          {unidades.length === 0 ? (
            <p className="redes-vazio">Nenhuma unidade cadastrada.</p>
          ) : (
            <ul className="rede-unidades">
              {unidades.map((u, i) => {
                const id = idUnidade(u);
                const aberto = aberta === id;
                const endereco = [u.endereco, u.numero].filter(Boolean).join(", ");
                const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${endereco} ${u.bairro ?? ""} ${u.cidade ?? ""} ${u.uf ?? ""}`,
                )}`;
                return (
                  <motion.li
                    key={id}
                    className="rede-unidade"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: SUAVE, delay: 0.1 + Math.min(i, 8) * 0.05 }}
                  >
                    <button
                      type="button"
                      className="rede-unidade-cabecalho"
                      aria-expanded={aberto}
                      aria-controls={`unidade-${id}`}
                      onClick={() => setAberta(aberto ? null : id)}
                    >
                      {/* dados reais têm unidade sem bairro: cai para a cidade, nunca "Unidade" sozinho */}
                      <span>Unidade {u.bairro || u.cidade || "sem bairro"}</span>
                      <FaChevronDown
                        className={`rede-unidade-seta ${aberto ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                    {aberto && (
                      <motion.div
                        id={`unidade-${id}`}
                        className="rede-unidade-corpo-anim"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: SUAVE }}
                      >
                      <div className="rede-unidade-corpo">
                        <p>
                          {endereco}
                          {u.complemento ? ` - ${u.complemento}` : ""}
                          {u.cep ? ` - CEP ${u.cep}` : ""}
                          <br />
                          {[u.cidade, u.uf].filter(Boolean).join(" / ")}
                        </p>
                        <a href={mapa} target="_blank" rel="noopener noreferrer">
                          Ver localização
                        </a>
                      </div>
                      </motion.div>
                    )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
};
