import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "../../../../Components/Button";
import { Title } from "../../../../Components/Title";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";

const IMG = "/images/home/chances-em-dobro";

const MARCAS = [
  ["powerade", "Powerade"],
  ["ades", "Ades"],
  ["del-valle-kapo", "Del Valle Kapo"],
  ["del-valle", "Del Valle"],
  ["sprite", "Sprite"],
  ["schweppes", "Schweppes"],
  ["absolut-sprite", "Absolut Sprite"],
  ["schweppes-mixed", "Schweppes Mixed"],
  ["jack-daniels", "Jack Daniel's"],
  ["cerpa", "Cerpa"],
  ["therezopolis", "Therezópolis"],
  ["estrella-galicia", "Estrella Galicia"],
  ["1906", "1906"],
  ["eisenbahn", "Eisenbahn"],
  ["sol", "Sol"],
  ["bavaria", "Bavaria"],
];

export const ChancesEmDobro = () => {
  // const { ref } = useTrackSection();

  return (
    <section
      // ref={ref}
      id="chances-em-dobro"
      className="relative -mt-[28px] flex w-full flex-col items-center gap-12 overflow-hidden rounded-[12px] bg-[url('/images/home/chances-em-dobro/bg.webp')] bg-cover bg-center bg-no-repeat px-4 pt-28 pb-12 shadow-[0_4px_0_0_var(--color-sec-100),0_16px_64px_0_var(--color-cont-shadow-pri-blur)] lg:gap-[6.4em] lg:rounded-[1.2em] lg:px-[6.4em] lg:pt-[8em] lg:pb-[6.4em] lg:shadow-[0_0.4em_0_0_var(--color-sec-100),0_1.6em_6.4em_0_var(--color-cont-shadow-pri-blur)]"
    >
      <Title
      boxClassName="w-full"
        nivel={2}
        alt="Chances em Dobro"
        titleImg={`${IMG}/titulo-chances.webp`}
        className="xl:max-w-96 2xl:!max-w-124  "
      />

      <div className="flex w-full flex-col items-center gap-12 lg:gap-[4.8em]">
        <div className="flex w-full flex-col items-center gap-8 lg:gap-[3.2em]">
          <p className="m-0 max-w-[768px] text-center font-title leading-none lg:max-w-[76.8em]">
            <span className="text-[20px] font-medium text-white lg:text-[2em]">Compre os </span>
            <strong className="text-[24px] font-black text-sec-500 lg:text-[2.4em]">
              produtos aceleradores
            </strong>
            <span className="text-[20px] font-medium text-white lg:text-[2em]"> e ganhe</span>
            <br />
            <strong className="text-[24px] font-black text-pri-highlight lg:text-[2.4em]">
              o dobro de chances!
            </strong>
          </p>

          <ul className="m-0 flex w-full max-w-[1000px] list-none flex-wrap items-center justify-center gap-1 p-0 max-lg:drop-shadow-[0_4px_5px_var(--color-pri-900)] lg:max-w-[100em] lg:gap-[1.6em]">
            {MARCAS.map(([arquivo, nome], index) => {
              const atraso = (index % 4) + 1;
              return (
                <motion.li key={arquivo} className="size-20 lg:size-[9.6em]" {...Animation(index / 10)}>
                  <Link to={`/produtos-participantes/?marca=${arquivo}`}>
                    <img
                      className={`floating aspect-square size-full rounded-full object-cover animation-delay-${atraso}`}
                      src={`${IMG}/marcas/${arquivo}.webp`}
                      alt={nome}
                      loading="lazy"
                    />
                  </Link>
                </motion.li>
              );
            })}
          </ul>

          <p className="m-0 max-w-[768px] text-center font-title text-[18px] leading-none text-white lg:max-w-[76.8em] lg:text-[1.8em]">
            <span className="font-medium">Confira também a </span>
            <strong className="font-black text-sec-500">lista de todos os produtos participantes </strong>
            <span className="font-medium">para saber quais produtos participam da campanha.</span>
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-[4.8em]">
          <div className="order-1 w-full max-w-[356px] lg:order-2 lg:w-[35.6em] lg:max-w-none">
            <Button
              link="/produtos-participantes/"
              color="secondary"
              fill="outline"
              icon
              linkClass="!w-full"
              childrenClass="!block min-w-0 text-center text-[18px] leading-none font-black lg:text-[1.8em]"
              className="!max-w-none !gap-4 !rounded-xl !px-8 !py-[18px] !text-[18px] !leading-none !font-black !shadow-[0_4px_0_0_var(--color-sec-500),0_16px_64px_0_var(--color-pri-900)] [&_svg]:!size-[14px] [&_svg]:!scale-100 lg:!gap-[1.6em] lg:!rounded-[1.2em] lg:!px-[3.2em] lg:!py-[1.8em] lg:!text-[length:inherit] lg:!shadow-[0_0.4em_0_0_var(--color-sec-500),0_1.6em_6.4em_0_var(--color-pri-900)] lg:[&_svg]:!size-[1.4em]"
            >
              Ver todos os produtos participantes
            </Button>
          </div>
          <div className="order-2 w-full max-w-[356px] lg:order-1 lg:w-[35.6em] lg:max-w-none">
            <Button
              link="/produtos-participantes/?impulsionador=true"
              color="secondary"
              icon
              linkClass="!w-full"
              childrenClass="!block min-w-0 text-center text-[18px] leading-none font-black lg:text-[1.8em]"
              className="!max-w-none !gap-4 !rounded-xl !px-8 !py-[18px] !text-[18px] !leading-none !font-black !shadow-[0_4px_0_0_var(--color-sec-100)] [&_svg]:!size-[14px] [&_svg]:!scale-100 lg:!gap-[1.6em] lg:!rounded-[1.2em] lg:!px-[3.2em] lg:!py-[1.8em] lg:!text-[length:inherit] lg:!shadow-[0_0.4em_0_0_var(--color-sec-100)] lg:[&_svg]:!size-[1.4em]"
            >
              Ver produtos que dão Chances em Dobro
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
