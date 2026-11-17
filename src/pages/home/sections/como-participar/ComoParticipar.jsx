import { HashLink } from "react-router-hash-link";
import { motion } from "motion/react";
import { Button } from "../../../../Components/Button";
import { Title } from "../../../../Components/Title";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";
import { useDesktop } from "../../../../hooks/useDesktop";
import "./como-participar.css";

const IMG = "/images/home/como-participar";

const copy =
  "m-0 max-w-full text-center text-base leading-snug font-normal text-white lg:text-left lg:text-[2em] lg:leading-normal lg:font-medium";

const forte = "font-black text-lg leading-none text-pri-100 lg:text-[1.2em]";
const forteSm = "font-black text-lg leading-none text-pri-100 lg:text-[1.2em]";
const forteClaroSm = "font-black text-lg leading-none text-white lg:text-[1.2em]";

function destinos(token) {
  const destino = (logado, visitante) => (token ? logado : visitante);

  return [
    destino("/minhas-compras/", "/login/"),
    "/produtos-participantes/",
    "/produtos-participantes/?impulsionadores=I",
    destino("/game/", "/login/"),
    destino("/game/", "/login/"),
    destino("/minhas-compras/", "/login/"),
  ];
}

function Ouro({ children, className = "", box = "" }) {
  return (
    <span className={`cp-sombra inline-block ${box}`}>
      <span className={`cp-ouro inline-block ${className}`}>{children}</span>
    </span>
  );
}

function TituloCard({ alt, id, className }) {
  return (
    <motion.div className="max-w-full shrink-0 lg:relative lg:left-[-31px]" {...Animation()}>
      <h3 className="m-0">
        <picture>
          <source media="(min-width: 1024px)" srcSet={`${IMG}/titulos/desktop/${id}.webp`} />
          <img
            src={`${IMG}/titulos/mobile/${id}.webp`}
            alt={alt}
            className={`block h-auto w-auto max-w-full object-contain ${className}`}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </h3>
    </motion.div>
  );
}

function Numero({ children, box = "" }) {
  return (
    <Ouro
      box={`relative z-0 w-full max-w-full shrink-0 text-center lg:w-auto ${box}`}
      className="cp-numero text-[190px] leading-[0.78] lg:text-[20em] lg:leading-none"
    >
      {children}
    </Ouro>
  );
}

function Botao({
  href,
  children,
  pale = false,
  mobilePale,
  texto = "text-xl lg:text-[3em]",
  largura = "w-full max-w-full lg:w-[35.6em]",
}) {
  const claroMobile = mobilePale ?? pale;
  const fundo =
    claroMobile === pale
      ? pale
        ? "!bg-sec-100 !shadow-[0_4px_0_0_var(--color-sec-500)] lg:!shadow-[0_0.4em_0_0_var(--color-sec-500)]"
        : "!bg-sec-500 !shadow-[0_4px_0_0_var(--color-sec-100)] lg:!shadow-[0_0.4em_0_0_var(--color-sec-100)]"
      : claroMobile
        ? "!bg-sec-100 !shadow-[0_4px_0_0_var(--color-sec-500)] lg:!bg-sec-500 lg:!shadow-[0_0.4em_0_0_var(--color-sec-100)]"
        : "!bg-sec-500 !shadow-[0_4px_0_0_var(--color-sec-100)] lg:!bg-sec-100 lg:!shadow-[0_0.4em_0_0_var(--color-sec-500)]";

  return (
    <Button
      link={href}
      target="_blank"
      color={claroMobile ? "primary" : "secondary"}
      linkClass={`!max-w-full ${largura}`}
      childrenClass={`!block w-full text-center !font-black !leading-none !text-pri-500 ${texto}`}
      className={`!w-full !max-w-full !rounded-[12px] !px-4 !py-3 !font-black !leading-none !text-[length:inherit] lg:!rounded-[1.2em] lg:!px-[3.2em] lg:!py-[1.8em] ${fundo}`}
    >
      {children}
    </Button>
  );
}

function Cartao({ href, dark, children, className = "", espaco = "gap-2", gapDesktop = "lg:gap-[6.4em]", navegavel = true }) {
  const classes = `flex w-full min-w-0 max-w-full flex-col items-center ${espaco} overflow-hidden rounded-[32px] px-4 py-5 backdrop-blur-[8px] transition-transform duration-500 ease-out hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:flex-row ${gapDesktop} lg:rounded-[3.2em] lg:p-[3.2em] ${
    dark
      ? "bg-pri-700 shadow-[0_4px_0_0_var(--color-sec-500),0_16px_64px_0_var(--color-pri-900)] lg:shadow-[0_0.4em_0_0_var(--color-sec-100),0_1.6em_6.4em_0_var(--color-cont-shadow-pri-blur)]"
      : "bg-pri-500 shadow-[0_4px_0_0_var(--color-sec-500),0_16px_64px_0_var(--color-pri-900)] lg:shadow-[0_0.4em_0_0_var(--color-sec-500),0_1.6em_6.4em_0_var(--color-pri-900)]"
  } ${className}`;

  return (
    <motion.div className="w-full" {...Animation()}>
      {navegavel ? (
        <HashLink to={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </HashLink>
      ) : (
        <div className={classes}>{children}</div>
      )}
    </motion.div>
  );
}

const coluna =
  "flex w-full min-w-0 flex-col items-center gap-3 lg:w-auto lg:flex-1 lg:items-start lg:justify-center lg:gap-[1.6em]";

export const ComoParticipar = () => {
  // const { ref } = useTrackSection();
  const isDesktop = useDesktop();
  const [participe, compre, acelerar, cadastre, jogue, concorra] = destinos(
    localStorage.getItem("token"),
  );

  return (
    <section
      // ref={ref}
      id="como-participar"
      className="relative z-[4] mb-[-2em] flex w-full flex-col items-center gap-12 overflow-hidden rounded-b-[16px] bg-[url('/images/home/como-participar/bg.webp')] bg-cover bg-center bg-no-repeat px-4 pt-28 pb-12 shadow-[0_4px_0_0_var(--color-sec-100),0_16px_64px_0_var(--color-cont-shadow-pri-blur)] lg:gap-[6.4em] lg:rounded-b-[1.6em] lg:px-[6.4em] lg:pt-[8em] lg:pb-[6.4em] lg:shadow-[0_0.4em_0_0_var(--color-sec-100),0_1.6em_6.4em_0_var(--color-cont-shadow-pri-blur)]"
    >
      <Title
        nivel={2}
        alt="Como Participar"
        titleImg={`${IMG}/titulo.webp`}
        className="!block !h-auto !w-full !max-w-[320px] !drop-shadow-none !-mt-[24px] !-mb-[53px] lg:!w-[40.5em] lg:!max-w-none lg:!-mt-[2.4em] lg:!-mb-[5.3em]"
      />

      <div className="flex w-full max-w-[560px] flex-col items-center gap-12 [container-type:inline-size] lg:w-full lg:max-w-[104.6em] lg:gap-[4.8em]">
        <Cartao href={participe} navegavel={false} className="lg:items-start">
          <div className="flex w-full flex-col items-center lg:min-w-0 lg:flex-1 lg:flex-row lg:items-end lg:justify-center lg:self-stretch">
            <Numero box="relative z-0 -mb-16 lg:mb-0 lg:-mr-[15.6em]">01</Numero>
            <img
              className="relative z-10 h-[151px] w-full object-contain lg:z-auto lg:ml-[14px] lg:h-[8rem] lg:w-auto lg:min-w-0 lg:flex-1 lg:[filter:drop-shadow(0_0.4em_5em_var(--color-pri-900))]"
              src={`${IMG}/pack-01.webp`}
              alt="Clube Barbosa"
            />
          </div>
          <div className={coluna}>
            <TituloCard alt="Participe" id="01" className="h-auto w-[230px] max-w-full lg:w-[31.6em]" />
            <div className="flex w-full min-w-0 flex-col items-center gap-3 lg:items-start lg:gap-[1.6em]">
              <p className={copy}>
                Faça parte do <strong className={forte}>Clube Barbosa</strong> e informe seu{" "}
                <strong className="font-black text-lg leading-none text-pri-100 lg:text-[1em] lg:leading-normal lg:font-extrabold">
                  CPF
                </strong>{" "}
                nas compras
              </p>
              <Botao href={participe} mobilePale>Clicando aqui</Botao>
            </div>
          </div>
        </Cartao>

        <Cartao href={compre} dark navegavel={false} gapDesktop="lg:gap-0" className="lg:items-center">
          <div className="order-2 flex w-full min-w-0 flex-col items-center gap-3 lg:order-none lg:w-[55.9em] lg:shrink-0 lg:items-start lg:justify-center lg:gap-[1.6em]">
            <TituloCard alt="Compre" id="02" className="h-auto w-[220px] max-w-full lg:w-[28.5em]" />
            <p className={copy}>
              A cada <strong className={forte}>R$30,00</strong> em compras de{" "}
              <strong className={forteClaroSm}>produtos Coca-cola</strong>{" "}
              <strong className={forte}>ganhe 1 chance</strong>
            </p>
            <Botao href={compre} pale mobilePale={false} texto="text-base lg:text-[2em]">
              Ver produtos participantes
            </Botao>
          </div>
          <div className="order-1 flex w-full flex-col items-center lg:order-none lg:h-[20em] lg:w-[42.3em] lg:shrink-0 lg:flex-row lg:items-end lg:justify-center">
            <Numero box="relative z-0 -mb-16 lg:mb-0 lg:-mr-[15.6em]">02</Numero>
            <img
              className="relative z-10 aspect-[311/117] w-full object-contain lg:z-1 lg:aspect-auto lg:h-[10.5em] lg:w-auto lg:min-w-0 lg:flex-1"
              src={`${IMG}/pack-02.webp`}
              alt="Produtos participantes"
              loading="lazy"
            />
          </div>
        </Cartao>

        <Cartao href={acelerar} navegavel={false} espaco="gap-1 lg:gap-8" className="lg:items-center">
          <Numero>03</Numero>
          <div className="flex w-full min-w-0 flex-col items-center gap-3 lg:w-auto lg:flex-1 lg:items-start lg:justify-center lg:gap-[1.6em]">
            <TituloCard alt="Aumente suas chances!" id="03" className="h-auto w-full max-w-[320px] lg:w-[63.1em] lg:max-w-full" />
            <p className={copy}>
              Na compra dos produtos aceleradores,{" "}
              <strong className={forte}>ganhe o dobro de chances</strong>
            </p>
            <Botao href={acelerar} mobilePale texto="text-base lg:text-[2.4em]" largura="w-full max-w-full lg:w-[36.6em]">
              Ver produtos aceleradores
            </Botao>
          </div>
        </Cartao>

        <Cartao href={cadastre} dark navegavel={false} espaco="gap-1 lg:gap-8" className="lg:items-center">
          <div className={`${coluna} order-2 lg:order-none`}>
            <TituloCard alt="Cadastre" id="04" className="h-auto w-[230px] max-w-full lg:w-[31.6em]" />
            <p className={copy}>
              Seus dados para <strong className={forteSm}>participar da promoção</strong>
            </p>
            <Botao href={cadastre} pale>Clicando aqui</Botao>
          </div>
          <div className="order-1 flex w-full justify-center lg:order-none lg:min-w-0 lg:flex-1 lg:justify-end lg:self-stretch">
            <Numero>04</Numero>
          </div>
        </Cartao>

        <Cartao href={jogue} espaco="gap-4 lg:gap-8" className="lg:items-center">
          <div className="flex w-full flex-col items-center lg:min-w-0 lg:flex-1 lg:flex-row lg:items-end lg:justify-center">
            <Numero box="relative z-0 -mb-20 lg:z-auto lg:order-2 lg:mb-0 lg:-ml-[6.4em]">05</Numero>
            <div className="relative z-10 flex w-full max-w-[300px] flex-col items-center lg:z-auto lg:order-1 lg:h-[20em] lg:w-[28.3em] lg:max-w-none">
              <img
                className="relative z-0 -mb-14 h-auto w-[148px] max-w-full object-contain lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:mb-0 lg:h-[11.6em] lg:w-auto"
                src={`${IMG}/gift.webp`}
                alt=""
                loading="lazy"
              />
              <img
                className="relative z-10 h-auto w-full object-contain lg:absolute lg:inset-x-0 lg:top-0 lg:z-0 lg:h-[11.6em]"
                src={`${IMG}/vale.webp`}
                alt="Vale-compras de R$ 200,00"
                loading="lazy"
              />
            </div>
          </div>
          <div className={coluna}>
            <TituloCard alt="Jogue" id="05" className="h-auto w-[220px] max-w-full lg:w-[21.4em]" />
            <p className={copy}>
              Na <strong className={forteSm}>Caixinha Surpresa Digital</strong> e descubra se ganhou{" "}
              <strong className={forteSm}>vale-compras de R$200,00</strong> na hora!
            </p>
          </div>
        </Cartao>

        <Cartao href={concorra} dark className="lg:items-center">
          <div className="order-2 flex w-full min-w-0 flex-col items-center gap-3 lg:order-none lg:w-[33.9em] lg:shrink-0 lg:items-start lg:justify-center lg:gap-[1.6em]">
            <TituloCard alt="Concorra" id="06" className="h-auto w-[232px] max-w-full lg:w-[32em]" />
            <p className={copy}>
              <strong className={forteClaroSm}>a </strong>
              <strong className={forteSm}>R$20 mil reais</strong> através da carteira digital Hub4Pay , +{" "}
              <strong className={forteClaroSm}>1</strong>{" "}
              <strong className={forteSm}>bicicleta elétrica</strong>, <strong className={forteClaroSm}>1</strong>{" "}
              <strong className={forteSm}>SmartTV</strong>, <strong className={forteClaroSm}>1</strong>{" "}
              <strong className={forteSm}>Iphone 17</strong>, e <strong className={forteClaroSm}>1</strong>{" "}
              <strong className={forteSm}>Playstation 5</strong>.
            </p>
          </div>
          <div className="order-1 flex w-full flex-col items-center lg:order-none lg:min-w-0 lg:flex-1 lg:flex-row lg:items-end lg:justify-center">
            <Numero box="relative z-0 -mb-16 lg:z-1 lg:mb-0 lg:-mr-[6.4em]">06</Numero>
            {!isDesktop && (
            <div className="relative z-10 flex w-full flex-col items-center">
              <img
                className="-mb-8 h-[89px] w-[301px] max-w-full object-contain"
                src={`${IMG}/badge-20.webp`}
                alt="R$ 20 mil"
                loading="lazy"
              />
              <div className="isolate flex w-full items-center justify-center">
                <div className="z-[2] -mr-7 flex min-w-0 flex-1 items-center justify-center">
                  <img
                    className="-mr-8 h-[150px] min-w-0 flex-1 object-contain"
                    src={`${IMG}/tv.webp`}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="h-[155px] w-[123px] shrink-0 object-contain"
                    src={`${IMG}/scooter.webp`}
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="z-[1] flex shrink-0 items-center">
                  <img
                    className="-mr-4 size-[70px] object-contain"
                    src={`${IMG}/ps5.webp`}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="h-[46px] w-[43px] object-contain"
                    src={`${IMG}/iphone.webp`}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            )}
            {isDesktop && (
            <div className="relative lg:h-[20em] lg:w-[40.3em]">
              <img
                className="absolute top-0 left-1/2 h-[89px] w-[min(301px,100%)] -translate-x-1/2 object-contain lg:right-0 lg:left-auto lg:h-[8.9em] lg:w-[30.1em] lg:translate-x-0"
                src={`${IMG}/badge-20.webp`}
                alt="R$ 20 mil"
                loading="lazy"
              />
              <img
                className="absolute bottom-0 left-0 h-[150px] w-[46%] object-contain lg:bottom-0 lg:left-[1.45em] lg:h-[14.3em] lg:w-[16.85em]"
                src={`${IMG}/tv.webp`}
                alt=""
                loading="lazy"
              />
              <img
                className="absolute bottom-0 left-[34%] h-[155px] w-[40%] object-contain lg:right-auto lg:bottom-0 lg:left-[15.1em] lg:h-[14.3em] lg:w-[16.85em]"
                src={`${IMG}/scooter.webp`}
                alt=""
                loading="lazy"
              />
              <img
                className="absolute right-[12%] bottom-2 h-[70px] w-[70px] object-contain lg:right-auto lg:bottom-0 lg:left-[29.15em] lg:h-[14.3em] lg:w-[7em]"
                src={`${IMG}/ps5.webp`}
                alt=""
                loading="lazy"
              />
              <img
                className="absolute right-0 bottom-10 h-[46px] w-[43px] object-contain lg:right-auto lg:bottom-auto lg:top-[10.55em] lg:left-[34.55em] lg:h-[4.6em] lg:w-[4.3em]"
                src={`${IMG}/iphone.webp`}
                alt=""
                loading="lazy"
              />
            </div>
            )}
          </div>
        </Cartao>
      </div>
    </section>
  );
};
