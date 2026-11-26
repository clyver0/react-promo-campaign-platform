import { Title } from "../../../../Components/Title";

import { motion } from "motion/react";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";
import { Detalhe } from "../../../../Components/home/Detalhe";
import { useIsMobile } from "../../../../data/useIsMobile";
import { Button } from "../../../../Components/Button";
import { SectionFooter } from "../../../../Components/SectionFooter";

export const Premios = ({ shadow = true }) => {
  // const { ref } = useTrackSection();
  const { isMobile } = useIsMobile(768);
  const token = localStorage.getItem("token");
  return (
    <section
      // ref={ref}
      id="premios"
      className={`section-home section-home-primary `}
    >
      <div className="wrapper-home section-premios ">
        <Title
          className="title-premios"
          color="secondary"
          alt="Prêmios"
          titleImg="images/titles/premios.webp"
        />
        {isMobile ? (
          <div className="premios-wrapper ">
            <motion.div {...Animation()} className="z-1 premios-img   ">
              <img
                className="premios-img floating"
                alt="03 Motos Elétricas"
                src="/images/home/hero/headline.webp"
              />
            </motion.div>

            <div className="premios-div  ">
              <motion.div {...Animation()} className=" premios-img ">
                <img
                  className="premios-img floating "
                  alt="03 Motos Elétricas"
                  src="/images/home/hero/premio-final.webp"
                />
              </motion.div>
              <motion.div {...Animation(0.1)} className="premios-img ">
                <img
                  className="premios-img floating z-1"
                  alt="Moto Elétrica"
                  src="/images/home/hero/premio-medio.webp"
                />
              </motion.div>
              <motion.div {...Animation(0.1)} className="premios-img w-5/6 ">
                <img
                  className="premios-img floating z-1"
                  alt="Moto Elétrica"
                  src="/images/home/hero/premio-inst.webp"
                />
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="premios-md-wrapper w-full flex-col items-stretch">
            {/* linha 1  */}

            <motion.div
              className="premios-md-img-wrapper  "
              {...Animation(0.3)}
            >
              <img
                src="/images/home/hero/desktop/headline.webp"
                alt="Concorra a + De R$ 1 Milhão em Prêmios"
                className="premios-md-img  floating animation-delay-4 "
              />
            </motion.div>

            {/* linha 2  */}

            <div className="premios-md-div flex-row ">
              <motion.div
                className="premios-md-img-wrapper   "
                {...Animation()}
              >
                <img
                  src="/images/home/hero/desktop/premio-final.webp"
                  alt="1 Grande Prêmio - R$250 Mil"
                  className="premios-md-img  floating animation-delay-1 "
                />
              </motion.div>
              <motion.div
                className="premios-md-img-wrapper"
                {...Animation(0.1)}
              >
                <img
                  src="/images/home/hero/desktop/premio-medio.webp"
                  alt="Semanais - 18 Prêmios de R$ 10 Mil"
                  className="premios-md-img  floating animation-delay-2 "
                />
              </motion.div>
              <motion.div
                className="premios-md-img-wrapper"
                {...Animation(0.1)}
              >
                <img
                  src="/images/home/hero/desktop/premio-inst.webp"
                  alt="Instantâneos - 4.760 Prêmios de Até R$500"
                  className="premios-md-img  floating animation-delay-2 "
                />
              </motion.div>
            </div>
          </div>
        )}
      </div>
      <SectionFooter />
    </section>
  );
};
