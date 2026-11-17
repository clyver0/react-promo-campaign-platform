import { Title } from "../../../../Components/Title";

import { motion } from "motion/react";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";
import { Detalhe } from "../../../../Components/home/Detalhe";
import { useIsMobile } from "../../../../data/useIsMobile";
import { Button } from "../../../../Components/Button";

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
          className=""
          color="secondary"
          alt="Prêmios"
          titleImg="images/titles/premios.webp"
        />
        {isMobile ? (
          <div className="premios-wrapper ">
            <div className="premios-div   ">
              <motion.div
                {...Animation()}
                className="z-1 premios-img   "
              >
                <img
                  className="premios-img floating"
                  alt="03 Motos Elétricas"
                  src="/images/home/hero/premio-final.webp"
                />
              </motion.div>
              <motion.div {...Animation(0.1)} className="premios-img ">
                <img
                  className="premios-img floating "
                  alt="Moto Elétrica"
                  src="/images/home/hero/premio-inst.webp"
                />
              </motion.div>
            </div>
             <div className="premios-div  gap-0 space-y-[-3%] ">
              <motion.div
                {...Animation()}
                className=" premios-img  w-1/2 "
              >
                <img
                  className="premios-img floating "
                  alt="03 Motos Elétricas"
                  src="/images/home/hero/premio-medio-tag.webp"
                />
              </motion.div>
              <motion.div {...Animation(0.1)} className="premios-img ">
                <img
                  className="premios-img floating z-1"
                  alt="Moto Elétrica"
                  src="/images/home/hero/premio-medio.webp"
                />
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="premios-md-wrapper flex-row w-full items-stretch">
            {/* linha 1  */}

            <div className="premios-md-div flex-col ">
              <motion.div
                className="premios-md-img-wrapper  flex-5 "
                {...Animation()}
              >
                <img
                  src="/images/home/hero/desktop/premio-final.webp"
                  alt="06 Prêmios de 1 ano de Supermercado Grátis"
                  className="premios-md-img  floating animation-delay-1 "
                />
              </motion.div>
              <motion.div
                className="premios-md-img-wrapper  flex-2"
                {...Animation(0.1)}
              >
                <img
                  src="/images/home/hero/desktop/premio-inst.webp"
                  alt="Vales-Compras Todo Dia Direto no Caixa"
                  className="premios-md-img  floating animation-delay-2 "
                />
              </motion.div>
            </div>

            {/* linha 2  */}

            <div className="premios-md-div flex-col space-y-[-5%]">
              <motion.div
                className="premios-md-img-wrapper  flex-1 ml-[20%]"
                {...Animation(0.2)}
              >
                <img
                  src="/images/home/hero/desktop/premio-medio-tag.webp"
                  alt="06 Scooters Elétricas*"
                  className="premios-md-img  floating animation-delay-3 object-left"
                />
              </motion.div>
              <motion.div
                className="premios-md-img-wrapper  flex-3"
                {...Animation(0.3)}
              >
                <img
                  src="/images/home/hero/desktop/premio-medio.webp"
                  alt="Scooter Elétrica"
                  className="premios-md-img  floating animation-delay-4 "
                />
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
