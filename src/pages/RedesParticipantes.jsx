import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { FaArrowLeftLong, FaChevronDown } from "react-icons/fa6";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Title } from "../Components/Title";
import { Button } from "../Components/Button";
import { Loading } from "../Components/Loading";
import { VoltarAoTopo } from "../Components/VoltarAoTopo";
import api from "../services/api";

// Lista longa (centenas de redes): os cards são montados em lotes conforme a rolagem. O próximo lote entra
// bem antes do fim da tela (MARGEM_PRE_CARGA), para o usuário não perceber. A busca continua valendo para TODAS
// as redes (os dados vêm inteiros do GET /branches; só a renderização é em lotes).
const LOTE = 24; // 4 fileiras de 6 no desktop, 12 fileiras de 2 no celular
const MARGEM_PRE_CARGA = "1200px 0px";

// Animações curtas (MotionConfig reducedMotion="user" desliga movimento para quem pede "reduzir movimento").
const SUAVE = [0.22, 1, 0.36, 1];
const animCard = (i) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.12 } },
  // cascata por coluna (até 6), para a fileira entrar da esquerda para a direita
  transition: { duration: 0.3, ease: SUAVE, delay: (i % 6) * 0.04 },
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

const useRedes = () => {
  const [redes, setRedes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [exemplo, setExemplo] = useState(false);

  useEffect(() => {
    let ativo = true;
    api
      .get("/branches")
      .then((resp) => ativo && setRedes(resp?.branches || []))
      .catch(async (erro) => {
        console.error("Erro ao buscar redes:", erro);
        // Só em desenvolvimento: sem API local, mostra dados de exemplo para ver o layout.
        if (import.meta.env.DEV && ativo) {
          const { redesMock } = await import("../data/redesMock.js");
          setRedes(redesMock.branches);
          setExemplo(true);
        }
      })
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, []);

  const ordenadas = useMemo(
    () =>
      [...redes].sort((a, b) =>
        a.branch.localeCompare(b.branch, "pt-BR", { sensitivity: "base" }),
      ),
    [redes],
  );

  return { redes: ordenadas, carregando, exemplo };
};

export const RedesParticipantes = () => {
  const { redes, carregando, exemplo } = useRedes();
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

  const abrirRede = (rede, evento) => {
    ancora.current = { nome: rede.branch, topo: evento.currentTarget.getBoundingClientRect().top };
    setSelecionada(rede);
    // "instant": o site tem scroll-behavior: smooth global, que faria a página rolar pela lista inteira
    window.scrollTo({ top: 0, behavior: "instant" });
  };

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

const RedesLista = ({ redes, carregando, busca, setBusca, abrirRede, qtdVisivel, setQtdVisivel }) => {
  const termo = normalizar(busca);

  const filtradas = useMemo(() => {
    if (!termo) return redes;
    return redes.filter(
      (r) =>
        normalizar(r.branch).includes(termo) ||
        (r.units || []).some((u) => unidadeCombina(u, termo)),
    );
  }, [redes, termo]);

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
      <p className="redes-intro">
        <span className="redes-intro-destaque">
          Apenas as compras feitas nas lojas listadas aqui
        </span>{" "}
        serão válidas para a promoção.
      </p>

      <div className="redes-lista">
        <div className="redes-busca">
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
        </div>

        {carregando ? (
          <Loading />
        ) : filtradas.length === 0 ? (
          <p className="redes-vazio">Nenhum resultado encontrado.</p>
        ) : (
          <>
          <ul className="redes-grade">
            {/* popLayout: ao filtrar, quem sai encolhe e some; quem fica desliza para a nova posição */}
            <AnimatePresence mode="popLayout" initial={false}>
            {visiveis.map((rede, i) => (
              <motion.li key={rede.branch} layout="position" {...animCard(i)}>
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
            ))}
            </AnimatePresence>
          </ul>
          {temMais && <div ref={sentinela} className="redes-sentinela" aria-hidden="true" />}
          </>
        )}
      </div>

      <Button
        link="/produtos-participantes/"
        color="secondary"
        fill="solid"
        icon
        className="redes-botao-produtos"
        childrenClass="!w-[262px]"
      >
        {"Produtos\nparticipantes"}
      </Button>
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
                      <span>Unidade {u.bairro}</span>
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
