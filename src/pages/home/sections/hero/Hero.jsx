import { useContext, useEffect } from "react";
import { AppContext } from "../../../../data/AppContext";
import { useTrackSection } from "../../../../data/useTrackSection";
import { BrandLogos } from "../../components/BrandLogos";
import { useIsMobile } from "../../../../data/useIsMobile";
import { Detalhe } from "../../../../Components/home/Detalhe";
import { motion } from "motion/react";
import { Animation } from "../../../../data/Animation";
import { SectionFooter } from "../../../../Components/SectionFooter";

export const Hero = () => {
  const { ref, inViewTop } = useTrackSection();
  const { setIsHeroInView } = useContext(AppContext);
  const token = localStorage.getItem("token");
  const { isMobile } = useIsMobile(768);

  useEffect(() => {
    setIsHeroInView(inViewTop);
    return () => setIsHeroInView(false);
  }, [inViewTop, setIsHeroInView]);
  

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
            <motion.div {...Animation()} className="img-hero wiggle">
              <img
                className="img-hero floating "
                alt="Promoção Natal Encantado - Copercana"
                src="/images/home/hero/selo.webp"
              />
            </motion.div>

            {/* Premios  */}

       
              <p className="font-title text-3xl">Concorra a</p>
              <motion.div {...Animation()} className="z-1 img-hero floating animation-delay-3">
                <img
                  className="img-hero"
                  alt="1 Grande Prêmio - R$250 Mil"
                  src="/images/home/hero/premio-final.webp"
                />
              </motion.div>

              <motion.div {...Animation()} className="z-1 img-hero floating animation-delay-2">
                <img
                  className="img-hero"
                  alt="Semanais - 18 Prêmios de R$10 Mil"
                  src="/images/home/hero/premio-medio.webp"
                />
              </motion.div>

        

            {/* Headline, Persona, Trevo e Logos  */}

              <div className="div-hero gap-0 flex-row space-x-[-100%] items-start ">
                {/* Persona  */}
                <motion.div {...Animation()} className="img-hero floating-horizontal animation-delay-1">
                  <img
                    className="img-hero"
                    alt="Vic fazendo compras para participar na Promoção Sua Compra Vale Ouro"
                    src="/images/home/hero/persona.webp"
                  />
                </motion.div>

                   <motion.div {...Animation()} className="img-hero pt-[5%] max-w-[70%] ml-auto z-2 floating">
                  <img
                    className="img-hero"
                    alt="Instantâneos - 4.760 Prêmios de Até R$500 - No Baú Premiâdo Digital."
                    src="/images/home/hero/premio-inst.webp"
                  />
                </motion.div>
              </div>

          
         
          </div>
        ) : (
          <div className="div-hero-desk flex-row ">
            {/* Coluna 1  - Selo*/}
            <div className=" div-hero-desk space-x-[-30%] flex-row flex-1 2xl:flex-3 -500 ">
              <div className="img-wrapper-desk xl:items-end flex-4 floating-horizontal animation-delay-1">
                <motion.img
                  {...Animation()}
                  alt="Vic fazendo compras para participar na Promoção Sua Compra Vale Ouro"
                  className="img-hero-desk object-bottom"
                  src="/images/home/hero/desktop/persona.webp"
                />
              </div>

              <div className=" img-hero-desk flex-3 items-end pb-[30%] wiggle ">
                <motion.img
                  {...Animation(0.2)}
                  alt="Promoção Sua Compra Vale Ouro - Marcas Campeãs"
                  className="img-hero-desk  "
                  src="/images/home/hero/desktop/selo.webp"
                />
              </div>
            </div>
            {/* Coluna 2 */}
            <div className=" div-hero-desk pb-[5%] flex-1 2xl:flex-2 ">
              {/* Headline  */}
              <div className=" img-wrapper-desk flex-2 wiggle">
                <motion.img
                  {...Animation(0.4)}
                  alt="+ de R$1 Milhão em Prêmios"
                  className="img-hero-desk "
                  src="/images/home/hero/desktop/headline.webp"
                />
              </div>

              {/* Premio Final + Premios Medio / Premio Premio Inst */}
              <div className="div-hero-desk flex-3">
                <div className="img-wrapper-desk z-1 flex-3 animation-delay-3 floating">
                  <motion.img
                    {...Animation(0.6)}
                    alt="1 Grande Prêmio - R$250 Mil"
                    className="img-hero-desk "
                    src="/images/home/hero/desktop/premio-final.webp"
                  />
                </div>

                <div className="div-hero-desk flex-row flex-2">
                  <div className="img-wrapper-desk floating">
                    <motion.img
                      {...Animation(0.8)}
                      alt="Semanais - 18 Prêmios de R$10 Mil"
                      className="img-hero-desk "
                      src="/images/home/hero/desktop/premio-medio.webp"
                    />
                  </div>
                  <div className="img-wrapper-desk animation-delay-2 floating">
                    <motion.img
                      {...Animation(1)}
                      alt="Instantâneos - 4.760 Prêmios de Até R$500 - No Baú Premiado Digital"
                      className="img-hero-desk  "
                      src="/images/home/hero/desktop/premio-inst.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
        <SectionFooter className="z-3 absolute -bottom-1" />
    </section>
  );
};
