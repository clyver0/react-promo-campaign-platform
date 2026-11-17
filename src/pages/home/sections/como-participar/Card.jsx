import { motion } from "motion/react";
import { Animation } from "../../../../data/Animation";
import { HashLink } from "react-router-hash-link";

const cardBase =
  "flex w-full flex-col items-center rounded-xl px-4 py-6 md:p-8 transition-transform duration-500 ease-out hover:scale-105 lg:flex-row lg:gap-12 rounded-xl ";
const cardClaro =
  "bg-pri-main [box-shadow:var(--shadow-cont-sec),var(--shadow-cont-sec-blur)]";
const cardEscuro =
  "bg-sec-main shadow-2xl [box-shadow:var(--shadow-cont-pri),var(--shadow-cont-pri-blur)]";
const img = "/images/home/como-participar";

export const Card = ({
  children,
  href,
  dark = false,
  className = "",
  gap = "lg:gap-12",
}) => {
  const classes = `${cardBase} ${dark ? cardEscuro : cardClaro} ${gap} ${className}`;

  return (
    <motion.div className="w-full" {...Animation()}>
      {href ? (
        <HashLink to={href} className={classes}>
          {children}
        </HashLink>
      ) : (
        <div className={classes}>{children}</div>
      )}
    </motion.div>
  );
};

export const Ouro = ({ children, className = "", box = "" }) => {
  return (
    <span className={`cp-sombra inline-block ${box}`}>
      <span className={`cp-ouro inline-block ${className}`}>{children}</span>
    </span>
  );
};

export function Numero({ children, className = "" }) {
  return (
    <Ouro
      box={`relative z-0 w-full max-w-full shrink-0 text-center lg:w-auto ${className}`}
      className="cp-numero text-[190px] leading-[0.78] lg:text-9xl lg:leading-none"
    >
      {children}
    </Ouro>
  );
}

export function TituloCard({ id, alt, className = "" }) {
  return (
    <motion.div
      className="max-w-full shrink-0 lg:relative lg:-left-8"
      {...Animation()}
    >
      <h3 className="m-0">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={`${img}/titulos/desktop/${id}.webp`}
          />
          <img
            src={`${img}/titulos/mobile/${id}.webp`}
            alt={alt}
            className={`block h-auto max-w-full object-contain ${className}`}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </h3>
    </motion.div>
  );
}

export function Premio({ src, alt = "", className = "" }) {
  return (
    <img
      src={`${img}/${src}.webp`}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
