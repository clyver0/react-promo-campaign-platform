import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useProducts } from "../Components/Produtos-Participantes/useProducts";
import { filterProducts } from "../Components/Produtos-Participantes/filterProducts";
import { Search } from "../Components/Search";
import { Title } from "../Components/Title";
import Container from "../Components/Container";
import { Loading } from "../Components/Loading";
import { ProductsLi } from "../Components/Produtos-Participantes/ProductsLi";
import { SelectProducts } from "../Components/Produtos-Participantes/SelectProducts";
import { CheckboxProducts } from "../Components/Produtos-Participantes/CheckboxProducts";
import { Animation } from "../data/Animation";
import { useSearchParams } from "react-router-dom";
import { Button } from "../Components/Button";

export const ProdutosParticipantes = () => {
  const { data, loading } = useProducts();
  const [searchParams] = useSearchParams();

  const marcaParam = searchParams.get("marca") || "";
  const impulsionadorParam = searchParams.get("impulsionadores") || "";

  const [word, setWord] = useState("");
  const [marca, setMarca] = useState(marcaParam);
  const [chancesDobro, setChancesDobro] = useState(impulsionadorParam === "I");

  const marcasList = useMemo(() => {
    const unique = [...new Set(data.map((item) => item.marca))];

    return unique
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))
      .map((marca) => ({
        text: marca,
        value: marca,
      }));
  }, [data]);

  const filteredData = useMemo(
    () =>
      filterProducts({
        data,
        word,
        marca,
        chancesDobro,
      }),
    [data, word, marca, chancesDobro],
  );
  const hasMarca = filteredData.some((produto) => produto.marca);

  return (
    <section
      id="produtos-participantes"
      className="main-internas pb-0 relative! "
    >
      <Title
        titleImg={"/images/titles/produtos.webp"}
        alt={"Produtos Participantes"}
      />
      <p className="text-sec-text font-paragraph">
        <span className="text-sec-highlight font-title">
          Apenas os produtos participantes listadas aqui
        </span>{" "}
        serão válidas para a promoção.
      </p>
      {loading ? (
        <Loading />
      ) : (
        <div className="content-internas">
          <Container secondary className="product-filters">
            {hasMarca && (
              <div className="product-filter-wrapper">
                <h3 className="product-filter-label">Marca</h3>
                <SelectProducts
                  label="Marca"
                  name="Selecionar marca"
                  value={marca}
                  disabled={false}
                  onChange={(e) => setMarca(e.target.value)}
                  options={marcasList}
                  optionDefault="Selecione a marca"
                  className=""
                />
              </div>
            )}
            <div className="product-filter-wrapper">
              <h3 className="product-filter-label">Produto</h3>
              <Search
                placeholder="Busque por nome ou EAN"
                onChange={(e) => setWord(e?.target?.value?.toLowerCase())}
                word={word}
              />
            </div>
            <div className="product-filter-wrapper w-fit">
              <h3 className="product-filter-label text-nowrap">
                Chances em dobro
              </h3>
              <CheckboxProducts
                checked={chancesDobro}
                onChange={setChancesDobro}
              />
            </div>

            {/* {console.log(marca)} */}
          </Container>

          <Container className="products-list" secondary>
            {filteredData.length === 0 ? (
              <p className="">Nenhum resultado encontrado.</p>
            ) : (
              <>
                <ProductsLi
                  spanA="Nome"
                  spanB={hasMarca && "Marca"}
                  spanC="Ean"
                  className="products-li-labels"
                  spanClassName="products-li-span-label"
                />
                <ul className="products-ul ">
                  {filteredData.map((item, index) => (
                    <ProductsLi
                      key={item.ean ? `${item.ean}-${index}` : index} // Fallback para índice
                      spanA={item.produto}
                      spanB={item.marca}
                      spanC={item.ean}
                      spanD={item.produto_participante === "I"}
                    />
                  ))}
                </ul>
                <p className="mx-auto mt-4 font-title text-sec-300">
                  *Produtos em destaque dão chances em dobro!
                </p>
              </>
            )}
          </Container>
        </div>
      )}
      <p className="text-sec-text font-paragraph">
        <span className="text-sec-highlight font-title">
          Não são todas as lojas que participam da promoção.{" "}
        </span>
        Apenas compras feitas nas{" "}
        <a href="/lojas-participantes/" className="text-sec-click font-title">
          {" "}
          lojas participantes
        </a>{" "}
        são válidas para a promoção.{" "}
      </p>
      <Button color="secondary" link="/lojas-participantes/">
        Ver lojas participantes
      </Button>
    </section>
  );
};
