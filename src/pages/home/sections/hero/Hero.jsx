import { useTrackSection } from "../../../../data/useTrackSection";
import { BrandLogos } from "../../components/BrandLogos";
import { useIsMobile } from "../../../../data/useIsMobile";

export const Hero = () => {
  const { ref } = useTrackSection();
  const { isMobile } = useIsMobile(1024);

  return (
    <section
      ref={ref}
      id="index"
      className="relative z-[5] isolate mb-[-2em] box-border flex h-auto w-full flex-col items-center gap-0 overflow-hidden rounded-t-none rounded-b-[32px] bg-[url('/images/home/festival/bg-home.webp')] bg-cover bg-center bg-no-repeat px-4 pt-28 pb-6 shadow-[0_4px_0_var(--color-sec-500),0_16px_64px_var(--color-pri-900)] lg:h-[66.3em] lg:flex-row lg:items-end lg:justify-center lg:gap-[0.8em] lg:px-[0.9em] lg:pt-[12.8em] lg:pb-[0.6em]"
    >
      {!isMobile ? (
        <>
          <div className="hidden lg:flex lg:h-[51.1em] lg:w-[38.2em] lg:shrink-0 lg:flex-col lg:items-center">
            <img
              className="h-[38.1em] w-[38.2em] object-contain"
              src="/images/home/festival/selo.webp"
              alt="Festival de Prêmios Barbosa. Concorra a prêmios incríveis: R$ 20 mil e R$ 200."
              fetchPriority="high"
              decoding="async"
            />
            <img
              className="mb-[2.4em] h-[13em] w-[38.2em] object-contain"
              src="/images/home/festival/pack-hero.webp"
              alt="Produtos participantes da campanha"
            />
          </div>
          <div className="relative hidden lg:block lg:h-[51.1em] lg:w-[88em] lg:shrink-0">
            <img
              className="absolute top-[0.5%] left-[16.93%] z-[2] h-[41.88%] w-[59.09%] object-contain object-left-top"
              src="/images/home/festival/premio-final.webp"
              alt="Concorra a R$ 20 mil"
            />
            <img
              className="absolute top-[10.09%] left-[58.41%] z-[3] h-[31.31%] w-[30.34%] object-contain object-right-top"
              src="/images/home/festival/vale-compras.webp"
              alt="Vale-compras de R$ 200"
            />
            <img
              className="absolute bottom-[8em] left-[20.79%] z-[4] h-[53.03%] w-[28.75%] object-contain object-bottom"
              src="/images/home/festival/scooter.webp"
              alt="Bicicleta elétrica"
            />
            <div className="absolute top-[32.96%] left-[30.7%] z-[3] flex h-[45.01%] w-[48.86%] items-end">
              <img
                className="relative -right-[11.25%] h-[88.7%] w-[62.56%] object-contain"
                src="/images/home/festival/smart-tv.webp"
                alt="Smart TV"
              />
              <img
                className="relative right-[19.44%] bottom-[5%] h-[48.26%] w-[20.7%] object-contain object-bottom"
                src="/images/home/festival/iphone.webp"
                alt="iPhone 17"
              />
              <img
                className="relative right-[18.94%] bottom-[1%] h-[88.7%] w-[30%] object-contain object-bottom"
                src="/images/home/festival/ps5.webp"
                alt="PlayStation 5"
              />
            </div>
            <BrandLogos className="absolute bottom-[2.4em] left-0 flex w-[88em] max-w-full flex-nowrap items-center justify-center [&_li]:h-[5.4em] [&_li]:w-[5.4em]" />
          </div>
        </>
      ) : (
        <div className="flex w-[min(100%,560px)] flex-col items-center gap-[13.99cqi] [container-type:inline-size] lg:hidden">
          <div className="flex w-full flex-col items-center">
            <img
              className="aspect-[343/309] w-full object-contain"
              src="/images/home/festival/mobile/selo.webp"
              alt="Festival de Prêmios Barbosa. Concorra a prêmios incríveis: R$ 20 mil e R$ 200."
              fetchPriority="high"
              decoding="async"
            />
            <div className="flex w-full flex-col items-center gap-[4.66cqi]">
              <img
                className="aspect-[343/109] w-full object-contain"
                src="/images/home/festival/mobile/pack.webp"
                alt="Produtos participantes da campanha"
              />
              <BrandLogos className="flex w-full flex-wrap items-center justify-center gap-[2.332cqi] drop-shadow-xs [&_li]:size-[13.994cqi] [&_li]:shrink-0" />
            </div>
          </div>
          <div className="flex w-full flex-col items-center gap-[4.66cqi]">
            <p className="m-0 flex -rotate-[4.57deg] flex-col items-center text-center font-title leading-none text-pri-100">
              <span className="text-[7.58cqi] font-medium">Concorra a</span>
              <span className="text-[10.5cqi] font-black">
                Prêmios Incríveis!
              </span>
            </p>
            <div className="flex w-full flex-col items-center">
              <img
                className="mb-[-11.37%] aspect-[343/175] w-full object-contain"
                src="/images/home/festival/mobile/premio.webp"
                alt="R$ 20 mil"
                loading="lazy"
              />
              <p className="m-0 -rotate-[4.57deg] text-center font-title text-[7.58cqi] leading-none font-black text-pri-100">
                no sorteio final
              </p>
            </div>
            <div className="flex w-full flex-col items-center">
              <div className="flex w-full flex-col items-center">
                <img
                  className="mb-[-18.66%] aspect-[343/160] w-full object-contain"
                  src="/images/home/festival/mobile/gift.webp"
                  alt=""
                />
                <div className="flex w-full flex-col items-center">
                  <img
                    className="mb-[-4%] aspect-[343/160] w-full object-contain"
                    src="/images/home/festival/mobile/vale.webp"
                    alt="Vale-compras de R$ 200"
                    loading="lazy"
                  />
                  <div className="flex -rotate-[4.57deg] flex-col items-center text-center font-title leading-none text-white">
                    <p className="m-0 leading-none whitespace-nowrap">
                      <span className="text-[5.83cqi] font-medium text-white">
                        em Vale-Compras{" "}
                      </span>
                      <strong className="text-[7cqi] font-black text-pri-100">
                        Todos os Dias
                      </strong>
                    </p>
                    <p className="m-0 mt-[1.2cqi] leading-none whitespace-nowrap">
                      <span className="text-[5.83cqi] font-medium text-white">
                        na{" "}
                      </span>
                      <strong className="text-[7.58cqi] font-black text-pri-100">
                        Caixinha Surpresa digital
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
              <img
                className="mt-[3cqi] aspect-[343/376.5] w-full -scale-x-100 object-contain"
                src="/images/home/festival/mobile/scooter.webp"
                alt="Bicicleta elétrica"
                loading="lazy"
              />
              <img
                className="aspect-[343/249] w-full object-contain"
                src="/images/home/festival/mobile/tv.webp"
                alt="Smart TV"
                loading="lazy"
              />
              <div className="flex w-full items-end justify-center">
                <img
                  className="aspect-[154/180] w-[44.9%] object-contain"
                  src="/images/home/festival/mobile/ps5.webp"
                  alt="PlayStation 5"
                  loading="lazy"
                />
                <img
                  className="aspect-[182/180] w-[53.06%] object-contain"
                  src="/images/home/festival/mobile/iphone.webp"
                  alt="iPhone 17"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
