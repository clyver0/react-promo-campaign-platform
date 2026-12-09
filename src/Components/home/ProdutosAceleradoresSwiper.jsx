import { useEffect, useId, useMemo, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useProducts } from "../Produtos-Participantes/useProducts";
import { CardProduto } from "../Produtos-Participantes/CardProduto";
import { selecionarProdutosImpulsionadores } from "../../services/produtos";
import { Animation, MarcasAnimation } from "../../data/Animation";
import { chunkArray } from "../../data/chunkArray";
import { Loading } from "../Loading";

const getItensPorSlide = () => {
  if (typeof window === "undefined") return 12;
  if (window.innerWidth < 768) return 4; // mobile: 2x2
  if (window.innerWidth < 1024) return 6; // tablet: 3x2
  return 12; // desktop: 6x2
};

export const ProdutosAceleradoresSwiper = ({ limite = 50 }) => {
  const swiperId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { data, loading, erro } = useProducts();
  const [itensPorSlide, setItensPorSlide] = useState(getItensPorSlide);

  useEffect(() => {
    const atualizar = () => setItensPorSlide(getItensPorSlide());
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  const produtos = useMemo(
    () => selecionarProdutosImpulsionadores(data, limite),
    [data, limite],
  );

  const grupos = useMemo(
    () => chunkArray(produtos, itensPorSlide),
    [produtos, itensPorSlide],
  );

  if (loading) return <Loading />;
  if (erro) {
    return <p className="text-pri-text">Não foi possível carregar.</p>;
  }
  if (grupos.length === 0) return null;

  return (
    <motion.div className="swiper-div imp-swiper-div" {...Animation()}>
      <button
        type="button"
        aria-label="Produtos anteriores"
        className={`arrow-swiper custom-prev custom-prev-${swiperId} rotate-y-180`}
      />
      <Swiper
        key={itensPorSlide}
        className="marcas-swiper imp-produtos-swiper"
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={1}
        rewind={true}
        navigation={{
          prevEl: `.custom-prev-${swiperId}`,
          nextEl: `.custom-next-${swiperId}`,
        }}
      >
        {grupos.map((grupo, slideIndex) => (
          <SwiperSlide key={slideIndex} className="marcas-swiper-slide">
            {({ isActive }) => (
              <div className="imp-produtos-grid">
                {grupo.map((produto, index) => (
                  <motion.div
                    key={
                      produto.ean
                        ? `${produto.ean}-${produto.id_produto ?? index}`
                        : index
                    }
                    className="imp-produto-item"
                    {...MarcasAnimation({
                      delay: index / 10,
                      index,
                      isActiveAnimation: isActive,
                    })}
                  >
                    <Link
                      to={`/produtos-participantes/?marca=${encodeURIComponent(produto.marca.toLowerCase())}&aceleradores=true`}
                      className={`imp-produto-link ${!isActive ? "opacity-25" : ""}`}
                    >
                      <CardProduto
                        as="div"
                        produto={produto}
                        indice={index}
                        className="imp-produto-card"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        type="button"
        aria-label="Próximos produtos"
        className={`arrow-swiper custom-next custom-next-${swiperId} marcas-arrow-swiper`}
      />
    </motion.div>
  );
};
