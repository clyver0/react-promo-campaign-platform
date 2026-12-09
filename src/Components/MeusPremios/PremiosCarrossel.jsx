import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowCircleRight } from "react-icons/fa";
import { useIsMobile } from "../../data/useIsMobile";

// Figma (componente "meus-premios-modal"): card 152×134; 4 por vez no desktop, 1 no mobile; setas "swiper-arrow" 48 px.
const CARD = 152;
const GAP = 16;

// Card de um prêmio. `topo` = linha pequena ("vale-compras", "sorteio"); `valor` = linha grande dourada.
export const PremioCard = ({ topo, valor, valorPequeno = false }) => (
  <div className="premio-card">
    {topo && <span className="premio-card-topo">{topo}</span>}
    <span className={`premio-card-valor ${valorPequeno ? "premio-card-valor-pequeno" : ""}`}>{valor}</span>
  </div>
);

export const PremiosCarrossel = ({ premios, rotulo }) => {
  const { isMobile } = useIsMobile(768);
  const [swiper, setSwiper] = useState(null);
  const porVez = isMobile ? 1 : 4;
  const visiveis = Math.min(premios.length, porVez);
  const comSetas = premios.length > porVez; // seta só quando há card escondido
  const largura = visiveis * CARD + (visiveis - 1) * GAP;

  return (
    <div className="premios-carrossel" role="group" aria-label={rotulo}>
      {comSetas && (
        <button
          type="button"
          className="premios-seta premios-seta-anterior"
          aria-label="Prêmio anterior"
          onClick={() => swiper?.slidePrev()}
        >
          <FaArrowCircleRight aria-hidden="true" />
        </button>
      )}
      <Swiper
        key={porVez} // recria ao trocar desktop ↔ mobile (largura e quantidade por vez mudam)
        className="premios-swiper"
        style={{ width: largura }}
        // Mesma conta da largura: com menos cards que `porVez`, dividir por `porVez` encolhe o slide (2 prêmios → 68 px)
        // e o card de 152 px encavala no vizinho.
        slidesPerView={visiveis}
        slidesPerGroup={1}
        spaceBetween={GAP}
        rewind
        allowTouchMove={comSetas}
        onSwiper={setSwiper}
      >
        {premios.map((p, i) => (
          <SwiperSlide key={i} className="premios-slide">
            <PremioCard {...p} />
          </SwiperSlide>
        ))}
      </Swiper>
      {comSetas && (
        <button
          type="button"
          className="premios-seta"
          aria-label="Próximo prêmio"
          onClick={() => swiper?.slideNext()}
        >
          <FaArrowCircleRight aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
