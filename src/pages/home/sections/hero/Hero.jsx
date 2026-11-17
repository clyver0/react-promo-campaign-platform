import { useTrackSection } from "../../../../data/useTrackSection";
import { BrandLogos } from "../../components/BrandLogos";
import { useIsMobile } from "../../../../data/useIsMobile";
import { Detalhe } from "../../../../Components/home/Detalhe";
import { motion } from "motion/react";
import { Animation } from "../../../../data/Animation";

export const Hero = () => {
  const { ref } = useTrackSection();
  const token = localStorage.getItem("token");
  const { isMobile } = useIsMobile(768);

  return (
    <section
      ref={ref}
      id="index"
      className={` section-home section-home-primary section-hero ${
        token && "md:pt-40 2xl:pt-44"
      } `}
    >
      <div className="wrapper-hero  ">
        {isMobile ? (
          <div className="div-hero ">
            {/* Selo  */}
            <motion.div {...Animation()} className="img-hero">
              <img
                className="img-hero floating"
                alt="Promoção Natal Encantado - Copercana"
                src="/images/home/hero/selo.webp"
              />
            </motion.div>

            {/* Premios  */}

            <div className="div-hero  gap-3 ">
              <div className="div-hero  gap-3">
                <p className="font-title text-3xl">Concorra a</p>
                <motion.div {...Animation(0.1)} className="z-1 img-hero  ">
                  <img
                    className="img-hero"
                    alt="6 Prêmios de 1 Ano de Supermercado Grátis!"
                    src="/images/home/hero/premio-final.webp"
                  />
                </motion.div>
              </div>

              {/* Vales-compras  */}
              <motion.div {...Animation()} className="img-hero">
                <img
                  className="img-hero"
                  alt="Vales-Compras Direto no Caixa Todo Dia!"
                  src="/images/home/hero/premio-inst.webp"
                />
              </motion.div>

              {/* Scooter e Tag  */}
              <div className="div-hero  space-y-[-20%] ">
                <motion.div {...Animation()} className="img-hero max-w-3/5">
                  <img
                    className="img-hero"
                    alt="6 Scooters Elétrica"
                    src="/images/home/hero/premio-medio-tag.webp"
                  />
                </motion.div>
                <motion.div {...Animation()} className="z-1 img-hero  ">
                  <img
                    className="img-hero"
                    alt="Scooter"
                    src="/images/home/hero/premio-medio.webp"
                  />
                </motion.div>
              </div>
            </div>

            {/* Headline, Persona, Trevo e Logos  */}

            <div className="div-hero  gap-0 space-y-[-20%] ">
              <div className="div-hero space-y-[-30%]">
                {/* Headline  */}
                <motion.div {...Animation()} className="img-hero max-w-4/5  ">
                  <img
                    className="img-hero"
                    alt="Viva a magia do melhor Natal Copercana."
                    src="/images/home/hero/headline.webp"
                  />
                </motion.div>

                {/* Persona  */}
                <motion.div {...Animation()} className="img-hero">
                  <img
                    className="img-hero"
                    alt="Família fazendo compras no Supermercado Copercana"
                    src="/images/home/hero/persona.webp"
                  />
                </motion.div>
              </div>

              <div className="div-hero space-y-[-25%]">
                {/* Trevo  */}
                <motion.div {...Animation()} className="img-hero max-w-1/3  ">
                  <img
                    className="img-hero"
                    alt="Mascote Copercana"
                    src="/images/home/hero/trevo.webp"
                  />
                </motion.div>

                {/* Logos  */}
                <motion.div {...Animation()} className="img-hero">
                  <img
                    className="img-hero"
                    alt="Supermercado Copercana / Copercana Fácil"
                    src="/images/home/hero/logos.webp"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        ) : (
          <div className="div-hero-desk flex-row">
            {/* Coluna 1  - Selo*/}

            <div className=" div-hero-desk   ">
              <motion.img
                {...Animation()}
                alt="Promoção Natal Encantado - Copercana"
                className="img-hero-desk  wiggle   "
                src="/images/home/hero/desktop/selo.webp"
              />
            </div>

            {/* Coluna 2 */}

            <div className=" div-hero-desk   -space-y-[15%]">
              {/* Headline  */}
              <div className=" img-wrapper-desk flex-1 ">
                <motion.img
                  {...Animation(0.1)}
                  alt="Viva a magia do melhor Natal Copercana."
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/headline.webp"
                />
              </div>

              {/* Persona, Trevo, Logos */}
              <div className="div-hero-desk  flex-3 -space-y-[20%] ">
                {/* Persona  */}
                <div className="img-wrapper-desk flex-2 ">
                  <motion.img
                    {...Animation(0.2)}
                    alt="Família fazendo compras no Supermercado Copercana"
                    className="img-hero-desk floating  animation-delay-1"
                    src="/images/home/hero/desktop/persona.webp"
                  />
                </div>

                <div className=" div-hero-desk flex-row flex-1  -space-x-[5%]">
                  {/* Trevo  */}
                  <div className=" img-wrapper-desk flex-1 animate-bounce z-1">
                    <motion.img
                      {...Animation(0.3)}
                      alt="Mascote Copercana"
                      className="img-hero-desk   animation-delay-3"
                      src="/images/home/hero/desktop/trevo.webp"
                    />
                  </div>
                  {/* Logo  */}
                  <div className=" img-wrapper-desk flex-3 ">
                    <motion.img
                      {...Animation(0.4)}
                      alt="Supermercado Copercana / Copercana Fácil"
                      className="img-hero-desk "
                      src="/images/home/hero/desktop/logos.webp"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna 3 */}
            <div className="div-hero-desk ">
              {/* Ano de Supermercado, Vale-Compras */}
              <div className="div-hero-desk flex-2">
                {/* 1 Ano de Supermercado  */}
                <div className=" img-wrapper-desk flex-5 ">
                  <motion.img
                    {...Animation(0.5)}
                    alt="6 Prêmios de 1 Ano de Supermercado Grátis!"
                    className="img-hero-desk "
                    src="/images/home/hero/desktop/premio-final.webp"
                  />
                </div>
                {/* Vales-Compras  */}
                <div className=" img-wrapper-desk flex-2 ">
                  <motion.img
                    {...Animation(0.6)}
                    alt="Vales-Compras Direto no Caixa Todo Dia!"
                    className="img-hero-desk "
                    src="/images/home/hero/desktop/premio-inst.webp"
                  />
                </div>
              </div>

              <div className="div-hero-desk flex-2 flex-row space-x-[-35%]">
                {/* Scooter Tag  */}
                <div className=" img-wrapper-desk flex-1 ">
                  <motion.img
                    {...Animation(0.7)}
                    alt="6 Scooters Elétrica"
                    className="img-hero-desk object-top"
                    src="/images/home/hero/desktop/premio-medio-tag.webp"
                  />
                </div>
                {/* Scooter  */}
                <div className=" img-wrapper-desk flex-3 ">
                  <motion.img
                    {...Animation(0.8)}
                    alt="Scooter"
                    className="img-hero-desk floating animation-delay-4"
                    src="/images/home/hero/desktop/premio-medio.webp"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
