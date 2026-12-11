import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { FaChevronDown, FaMagnifyingGlass, FaCheck } from "react-icons/fa6";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../Components/Produtos-Participantes/useProducts";
import { filterProducts } from "../Components/Produtos-Participantes/filterProducts";
import { CardProduto } from "../Components/Produtos-Participantes/CardProduto";
import { ModalProduto } from "../Components/Produtos-Participantes/ModalProduto";
import { Title } from "../Components/Title";
import { Button } from "../Components/Button";
import { Loading } from "../Components/Loading";
import { VoltarAoTopo } from "../Components/VoltarAoTopo";
import { Animation } from "../data/Animation";
import { chaveMarca } from "../services/produtos";
import { BannerIndustria } from "../Components/BannerIndustriaSwiper";

// Layout: Figma "mc-27" → produtos-participantes (desktop 30123:6244, mobile 30123:6670).
// Lista longa (milhares de produtos): os cards são montados em lotes, a cada clique em "Ver mais" (a rolagem infinita
// acumulava milhares de nós no DOM e a página travava). A busca continua valendo para TODOS os produtos (os dados vêm
// inteiros do GET /products; só a renderização é em lotes).
const LOTE = 24; // 4 fileiras de 6 no desktop, 12 fileiras de 2 no celular

export const ProdutosParticipantes = () => {
  const { data, loading, erro, recarregar } = useProducts();
  const [searchParams] = useSearchParams();

  const marcaParam = searchParams.get("marca") || "";
  // ?impulsionador=true (padrão do site antigo) ou ?aceleradores=true (links já existentes): só produtos de chances em dobro
  const dobroParam = ["true", "1"].includes(searchParams.get("impulsionador") || searchParams.get("aceleradores") || "");

  const [word, setWord] = useState("");
  const [marca, setMarca] = useState(marcaParam);
  const [chancesDobro, setChancesDobro] = useState(dobroParam);
  const [qtdVisivel, setQtdVisivel] = useState(LOTE);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const fecharModal = useCallback(() => setProdutoSelecionado(null), []);

  // Mantém os filtros em sincronia com a URL (link novo com a página já aberta, botão voltar/avançar)
  useEffect(() => {
    setMarca(marcaParam);
    setChancesDobro(dobroParam);
    setQtdVisivel(LOTE);
  }, [marcaParam, dobroParam]);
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

  // ?marca=nestle ou ?marca=del-valle-kapo (sem acento/caixa/hífen) marca a opção do select. Marca que não existe na
  // lista é ignorada (mostra todas), em vez de filtrar para uma lista vazia.
  const marcaValor = useMemo(() => marcasList.find((m) => chaveMarca(m) === chaveMarca(marca)) ?? "", [marcasList, marca]);

  // useDeferredValue: o campo de busca responde na hora; a filtragem da lista inteira roda em segundo plano
  const palavra = useDeferredValue(word);
  const filteredData = useMemo(
    () => filterProducts({ data, word: palavra, marca: marcaValor, chancesDobro }),
    [data, palavra, marcaValor, chancesDobro],
  );

  const visiveis = filteredData.slice(0, qtdVisivel);
  const temMais = visiveis.length < filteredData.length;

  const verMais = () => setQtdVisivel((q) => q + LOTE);

  // Qualquer mudança de filtro volta ao primeiro lote
  const mudar = (setter) => (valor) => {
    setter(valor);
    setQtdVisivel(LOTE);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="produtos-participantes" className="main-internas pp relative">
        <Title
          titleImg="/images/titles/produtos-participantes.webp"
          alt="Produtos Participantes"
          className="title-produtos-participantes"
        />

        {/* <BannerIndustria/> */}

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
                  value={marcaValor}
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
              <span className="pp-campo-label">Produtos Aceleradores</span>
              <label className="pp-dobro-check">
                <input
                  type="checkbox"
                  checked={chancesDobro}
                  onChange={(e) => mudar(setChancesDobro)(e.target.checked)}
                  aria-label="Mostrar apenas produtos com aceleradores"
                />
                <span className="pp-dobro-caixa" aria-hidden="true">
                  <FaCheck />
                </span>
              </label>
            </div>
          </motion.div>

          {loading ? (
            <Loading />
          ) : erro ? (
            <p className="pp-vazio" role="alert">
              Não foi possível carregar os produtos agora.{" "}
              <button type="button" className="underline" onClick={() => recarregar()}>
                Tentar de novo
              </button>
            </p>
          ) : data.length === 0 ? (
            <p className="pp-vazio">Nenhum produto disponível no momento.</p>
          ) : filteredData.length === 0 ? (
            <p className="pp-vazio">Nenhum resultado encontrado.</p>
          ) : (
            <>
              <ul className="pp-grade">
                {visiveis.map((item, i) => (
                  <CardProduto
                    key={item.ean ? `${item.ean}-${item.id_produto ?? i}` : i}
                    produto={item}
                    indice={i}
                    atrasoBase={atrasoInicial}
                    onClick={setProdutoSelecionado}
                  />
                ))}
              </ul>
              <p className="sr-only" role="status">
                Mostrando {visiveis.length} de {filteredData.length} produtos.
              </p>
            </>
          )}

          <motion.div className="pp-rodape" {...Animation()}>
            {/* Texto só no mobile (o Figma desktop só tem o botão). "Lojas participantes" = página Redes Participantes
                (não existe rota /lojas-participantes/ neste site). Link do router, não <a href>: não recarrega o app. */}
            {/* "Ver mais": mobile = antes do texto; desktop = ao lado do botão de redes (filhos diretos do rodapé) */}
            {temMais && (
              <Button color="primary" fill="solid" className="pp-botao" onClick={verMais}>
                Ver mais
              </Button>
            )}
            <p className="pp-aviso">
              <span className="pp-aviso-destaque">Não são todas as lojas que participam da promoção</span>. Apenas as
              lojas listadas nas{" "}
              <Link to="/redes-participantes/" className="pp-aviso-link">
                lojas participantes
              </Link>
            </p>
            <Button link="/redes-participantes/" color="secondary" fill="outline" icon className="pp-botao" childrenClass="md:!w-[262px]">
              {"Ver redes\nparticipantes"}
            </Button>
          </motion.div>
        </div>

        <VoltarAoTopo focarSeletor="#pp-busca" />
        <ModalProduto
          produto={produtoSelecionado}
          onClose={fecharModal}
        />
      </section>
    </MotionConfig>
  );
};
