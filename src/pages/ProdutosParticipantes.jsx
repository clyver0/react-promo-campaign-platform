import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { FaChevronDown, FaMagnifyingGlass, FaCheck } from "react-icons/fa6";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../Components/Produtos-Participantes/useProducts";
import { filterProducts } from "../Components/Produtos-Participantes/filterProducts";
import { CardProduto } from "../Components/Produtos-Participantes/CardProduto";
import { Title } from "../Components/Title";
import { Button } from "../Components/Button";
import { Loading } from "../Components/Loading";
import { VoltarAoTopo } from "../Components/VoltarAoTopo";
import { Animation } from "../data/Animation";

// Layout: Figma "mc-27" → produtos-participantes (desktop 30123:6244, mobile 30123:6670).
// Lista longa (centenas de produtos): os cards são montados em lotes conforme a rolagem; a busca continua valendo
// para TODOS os produtos (os dados vêm inteiros do GET /products; só a renderização é em lotes).
const LOTE = 24; // 4 fileiras de 6 no desktop, 12 fileiras de 2 no celular
const MARGEM_PRE_CARGA = "1200px 0px";

export const ProdutosParticipantes = () => {
  const { data, loading, exemplo } = useProducts();
  const [searchParams] = useSearchParams();

  const marcaParam = searchParams.get("marca") || "";
  const aceleradoresParam = searchParams.get("aceleradores") || "";

  const [word, setWord] = useState("");
  const [marca, setMarca] = useState(marcaParam);
  const [chancesDobro, setChancesDobro] = useState(["true", "1"].includes(aceleradoresParam));
  const [qtdVisivel, setQtdVisivel] = useState(LOTE);
  // Na entrada da página os cards esperam o título, o texto e os filtros; depois (filtro, rolagem) entram sem atraso.
  const [atrasoInicial, setAtrasoInicial] = useState(0.6);
  useEffect(() => {
    const t = setTimeout(() => setAtrasoInicial(0), 1500);
    return () => clearTimeout(t);
  }, []);

  const marcasList = useMemo(
    () =>
      [...new Set(data.map((item) => item.marca))]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" })),
    [data],
  );

  // useDeferredValue: o campo de busca responde na hora; a filtragem da lista inteira roda em segundo plano
  const palavra = useDeferredValue(word);
  const filteredData = useMemo(
    () => filterProducts({ data, word: palavra, marca, chancesDobro }),
    [data, palavra, marca, chancesDobro],
  );

  const visiveis = filteredData.slice(0, qtdVisivel);
  const temMais = visiveis.length < filteredData.length;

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
  }, [temMais, visiveis.length]);

  // Qualquer mudança de filtro volta ao primeiro lote
  const mudar = (setter) => (valor) => {
    setter(valor);
    setQtdVisivel(LOTE);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="produtos-participantes" className="main-internas pp relative">
        {exemplo && <p className="pp-aviso-exemplo">Dados de exemplo (API indisponível em dev)</p>}
        <Title
          titleImg="/images/titles/produtos-participantes.webp"
          alt="Produtos Participantes"
          className="pp-title"
        />

        <div className="pp-conteudo">
          {/* Mesma animação do título (Animation), em cascata: título → texto → filtros → cards → rodapé */}
          <motion.p className="pp-intro" {...Animation(0.2)}>
            <span className="pp-intro-destaque">Apenas os produtos participantes listadas aqui</span>{" "}
            serão válidas para a promoção.
          </motion.p>

          <motion.div className="pp-filtros" {...Animation(0.4)}>
            <div className="pp-campo">
              <label htmlFor="pp-marca" className="pp-campo-label">
                Marca
              </label>
              <div className="pp-campo-caixa">
                <select
                  id="pp-marca"
                  name="marca"
                  value={marca}
                  onChange={(e) => mudar(setMarca)(e.target.value)}
                >
                  <option value="">Todas as marcas</option>
                  {marcasList.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <FaChevronDown className="pp-campo-seta" aria-hidden="true" />
              </div>
            </div>

            <div className="pp-campo">
              <label htmlFor="pp-busca" className="pp-campo-label">
                Produto
              </label>
              <div className="pp-campo-caixa">
                <FaMagnifyingGlass className="pp-campo-icone" aria-hidden="true" />
                <input
                  id="pp-busca"
                  type="search"
                  value={word}
                  onChange={(e) => mudar(setWord)(e.target.value.toLowerCase())}
                  placeholder="Busque pelo nome ou EAN do produto"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="pp-dobro">
              <span className="pp-campo-label">Chances em dobro</span>
              <label className="pp-dobro-check">
                <input
                  type="checkbox"
                  checked={chancesDobro}
                  onChange={(e) => mudar(setChancesDobro)(e.target.checked)}
                  aria-label="Mostrar apenas produtos com chances em dobro"
                />
                <span className="pp-dobro-caixa" aria-hidden="true">
                  <FaCheck />
                </span>
              </label>
            </div>
          </motion.div>

          {loading ? (
            <Loading />
          ) : filteredData.length === 0 ? (
            <p className="pp-vazio">Nenhum resultado encontrado.</p>
          ) : (
            <>
              <ul className="pp-grade">
                <AnimatePresence mode="popLayout">
                  {visiveis.map((item, i) => (
                    <CardProduto
                      key={item.ean ? `${item.ean}-${item.id_produto ?? i}` : i}
                      produto={item}
                      indice={i}
                      atrasoBase={atrasoInicial}
                    />
                  ))}
                </AnimatePresence>
              </ul>
              {temMais && <div ref={sentinela} className="pp-sentinela" aria-hidden="true" />}
            </>
          )}

          <motion.div className="pp-rodape" {...Animation()}>
            {/* Texto só no mobile (o Figma desktop só tem o botão). "Lojas participantes" = página Redes Participantes
                (não existe rota /lojas-participantes/ neste site). Link do router, não <a href>: não recarrega o app. */}
            <p className="pp-aviso">
              <span className="pp-aviso-destaque">Não são todas as lojas que participam da promoção</span>. Apenas as
              lojas listadas nas{" "}
              <Link to="/redes-participantes/" className="pp-aviso-link">
                lojas participantes
              </Link>
            </p>
            <Button link="/redes-participantes/" color="secondary" fill="solid" icon className="pp-botao" childrenClass="md:!w-[262px]">
              {"Ver redes\nparticipantes"}
            </Button>
          </motion.div>
        </div>

        <VoltarAoTopo focarSeletor="#pp-busca" />
      </section>
    </MotionConfig>
  );
};
