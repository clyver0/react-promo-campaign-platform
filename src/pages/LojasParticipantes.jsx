import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useLojas } from "../Components/Lojas-Participantes/useLojas";
import { filterLojas } from "../Components/Lojas-Participantes/filterLojas";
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

export const LojasParticipantes = () => {
  const { data, loading } = useLojas();
  const [searchParams] = useSearchParams();

  const [word, setWord] = useState("");

  const filteredData = useMemo(
    () =>
      filterLojas({
        data,
        word,
      }),
    [data, word],
  );

  const hasProductsWithKey = (array, key) => array.some((item) => item[key]);
  const hasUnidade = hasProductsWithKey(filteredData, "unidade");
  const hasLocal = hasProductsWithKey(filteredData, "local");
  const hasRazaoSocial = hasProductsWithKey(filteredData, "razao_social");

  return (
    <section id="lojas-participantes" className="main-internas pb-0 relative! ">
      <Title
        titleImg={"/images/titles/lojas-participantes.webp"}
        alt={"Lojas Participantes"}
      />
      <p className="text-sec-text font-paragraph">
        <span className="text-sec-highlight font-title">
          Apenas as compras feitas nas lojas listadas aqui
        </span>{" "}
        serão válidas para a promoção.
      </p>
      {loading ? (
        <Loading />
      ) : (
        <div className="content-internas">
          <Container secondary className="product-filters">
            <div className="product-filter-wrapper">
              <h3 className="product-filter-label">Pesquise por cidade, UF, bairro, rua ou nome da unidade</h3>
              <Search
                placeholder="Digite sua cidade, UF, bairro ou rua, ou o nome da unidade que deseja achar"
                onChange={(e) => setWord(e.target.value.toLowerCase())}
                word={word}
              />
            </div>
          </Container>

          <Container className="products-list" secondary>
            {filteredData.length === 0 ? (
              <p className="">Nenhum resultado encontrado.</p>
            ) : (
              <>
                <ProductsLi
                  spanA={hasUnidade && "Unidade"}
                  spanB={hasLocal && "Endereço"}
                  spanC={hasRazaoSocial && "Razão Social"}
                  className="products-li-labels"
                  spanClassName="products-li-span-label"
                  spanClassNameA="flex-1"
                  spanClassNameB="flex-2"
                />
                <ul className="products-ul ">
                  {filteredData.map((item, index) => (
                    <ProductsLi
                      key={item.unidade ? `${item.unidade}-${index}` : index} // Fallback para índice
                      spanA={item.unidade}
                      spanB={item.local}
                      spanC={item.razao_social}
                      spanClassNameA="flex-1"
                      spanClassNameB="flex-2"
                    />
                  ))}
                </ul>
              </>
            )}
          </Container>
        </div>
      )}
      <p className="text-sec-text font-paragraph">
        <span className="text-sec-highlight font-title">
          Não são todas as lojas que participam da promoção.{" "}
        </span>
        Apenas as compras com produtos listados nos{" "}
        <a href="/produtos-participantes/" className="text-sec-click font-title">
          {" "}
          produtos participantes
        </a>
        .
      </p>
      <Button color="secondary" link="/produtos-participantes/">
        Ver produtos participantes
      </Button>
    </section>
  );
};
