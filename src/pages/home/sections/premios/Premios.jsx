import { motion } from "motion/react";
import { Title } from "../../../../Components/Title";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";
import { useDesktop } from "../../../../hooks/useDesktop";
import "../../../../CSS/premios.css";

const IMG = "/images/home/premios";

function Premio({ src, alt, delay = 0, className = "", flutuar = true }) {
  return (
    <motion.div className={`relative ${className}`} {...Animation(delay)}>
      <img
        className={`${flutuar ? "floating " : ""}absolute inset-0 size-full object-contain`}
        src={src}
        alt={alt}
        loading="lazy"
      />
    </motion.div>
  );
}

export const Premios = () => {
  const { ref } = useTrackSection();
  const isDesktop = useDesktop();

  return (
    <section
      ref={ref}
      id="premios"
      className="relative z-[1] flex w-full flex-col items-center gap-12 overflow-hidden bg-[url('/images/home/premios/bg.webp')] bg-cover bg-center bg-no-repeat px-4 pt-28 pb-12 shadow-[0_4px_0_0_var(--color-sec-500),0_16px_64px_0_var(--color-pri-900)] lg:gap-[6.4em] lg:rounded-b-[3.2em] lg:px-[6.4em] lg:pt-[8em] lg:pb-[6.4em] lg:shadow-[0_0.4em_0_0_var(--color-sec-500),0_1.6em_6.4em_0_var(--color-pri-900)]"
    >
      <Title
        nivel={2}
        alt="Prêmios"
        titleImg={`${IMG}/titulo.webp`}
        className="!block !h-auto !w-[351px] !max-w-none !drop-shadow-none !-mt-[42px] !-mb-[48px] lg:!w-[35.1em] lg:!-mt-[4.2em] lg:!-mb-[4.8em]"
      />
      {isDesktop ? (
        <div className="flex w-full max-w-[101.8em] flex-col items-center gap-[1.6em]">
          <div className="flex w-full flex-col items-center">
            <Premio
              delay={0.5}
              className="relative z-10 -mb-[6.4em] h-[30em] w-[65.6em] "
              src={`${IMG}/vinte-mil.webp`}
              alt="Concorra a prêmios incríveis. R$ 20 mil no sorteio final."
            />
            <div className="flex h-[37.7em] w-full items-center gap-[2.3em]">
              <div className="isolate flex h-full min-w-0 flex-3 items-center justify-center">
                <Premio
                  delay={0.1}
                  className="z-[2] -mr-[11.8em] h-full w-[25.3em] shrink-0"
                  src={`${IMG}/scooter.webp`}
                  alt="Bicicleta elétrica"
                />
                <div className="z-[1] flex h-[20.4em] w-[38.3em] shrink-0 items-center">
                  <Premio
                    delay={0.3}
                    className="-mr-[15.5em] h-full min-w-0 flex-1"
                    src={`${IMG}/tv.webp`}
                    alt="Smart TV"
                  />
                  <div className="flex h-full min-w-0 flex-1 items-end">
                    <Premio
                      delay={0.5}
                      className="h-[11.1em] w-[8.9em] shrink-0"
                      src={`${IMG}/iphone.webp`}
                      alt="iPhone 17"
                    />
                    <Premio
                      delay={0.7}
                      className="h-full w-[12.9em] shrink-0"
                      src={`${IMG}/ps5.webp`}
                      alt="PlayStation 5"
                    />
                  </div>
                </div>
              </div>
              <Premio
                delay={0.5}
                className="h-full min-w-0 flex-2"
                src={`${IMG}/vale.webp`}
                alt="R$ 200 em vale-compras todos os dias na caixinha surpresa digital."
              />
            </div>
          </div>
          <p className="m-0 max-w-[76.8em] text-center font-title leading-none text-white">
            <strong className="text-[3em] font-black text-pri-highlight">R$20 mil reais</strong>
            <span className="text-[2.4em] font-medium"> através da carteira digital, 1 </span>
            <strong className="text-[3em] font-black text-pri-highlight">bicicleta elétrica</strong>
            <span className="text-[2.4em] font-medium">, 1 </span>
            <strong className="text-[3em] font-black text-pri-highlight">smart TV</strong>
            <span className="text-[2.4em] font-medium">, 1 </span>
            <strong className="text-[3em] font-black text-pri-highlight">Iphone 17</strong>
            <span className="text-[2.4em] font-medium">, e 1 </span>
            <strong className="text-[3em] font-black text-pri-highlight">Playstation 5</strong>
            <span className="text-[2.4em] font-medium">.</span>
          </p>
        </div>
      ) : (
        <div className="flex w-full max-w-[560px] flex-col items-center gap-3 [container-type:inline-size]">
          <Premio
            delay={0.5}
            className="aspect-[343/126] w-full"
            src={`${IMG}/mobile/vinte-mil.webp`}
            alt="R$ 20 mil"
          />
          <Premio
            delay={0.3}
            className="aspect-[343/249] w-full"
            src={`${IMG}/mobile/tv.webp`}
            alt="Smart TV"
          />
          <Premio
            delay={0.1}
            className="aspect-[343/376.5] w-full -scale-x-100"
            src={`${IMG}/scooter.webp`}
            alt="Bicicleta elétrica"
          />
          <div className="flex w-full items-end justify-center">
            <Premio
              delay={0.7}
              className="-mr-[2.3cqi] aspect-[154/180] w-[44.9%]"
              src={`${IMG}/ps5.webp`}
              alt="PlayStation 5"
            />
            <Premio
              delay={0.5}
              className="aspect-[182/180] w-[53.06%]"
              src={`${IMG}/iphone.webp`}
              alt="iPhone 17"
            />
          </div>
          <div className="floating flex w-full flex-col items-center pb-10">
            <Premio
              flutuar={false}
              delay={0.4}
              className="-mb-[18.66cqi] aspect-[343/160] w-full"
              src={`${IMG}/mobile/gift.webp`}
              alt=""
            />
            <Premio
              flutuar={false}
              delay={0.5}
              className="-mb-[6cqi] aspect-[343/160] w-full"
              src={`${IMG}/mobile/vale.webp`}
              alt="R$ 200"
            />
            <div className="flex w-full -rotate-[4.57deg] flex-col items-center text-center font-title leading-none text-white">
              <p className="m-0">
                <span className="text-[5.83cqi] font-medium">em vale-compras </span>
                <strong className="text-[7cqi] font-black text-pri-highlight">todos os dias</strong>
              </p>
              <p className="m-0 mt-[1.2cqi]">
                <span className="text-[5.83cqi] font-medium">na </span>
                <strong className="text-[7.58cqi] font-black text-pri-highlight">caixinha surpresa digital</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
