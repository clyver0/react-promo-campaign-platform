import { memo, useId, useState } from "react";

// Card de produto — Figma mc-27: desktop 30123:6252 (acelerador) / 30123:6261 (normal), mobile 30123:6677 / 30123:6684.
// Acelerador ("I" em produto_participante) = fundo rosa sólido + selo "ACELERADOR"; normal = fundo translúcido.

const aoFalharImagem = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = "/images/indisponivel.jpg";
};

// Ícone do selo: bolinha 12×12 (gradiente #fff67b → #fffece) com a estrela do Figma ("title-icon", 30123:6256, 8×8,
// gradiente #2E397E → #FF3FDC) a 2 px das bordas. Círculo e estrela no MESMO SVG: antes eram um <span> CSS + um SVG, e em
// posições fracionárias o navegador encaixava cada um num pixel diferente (estrela ~0,4 px fora do centro).
// Inline, sem requisição extra.
export const EstrelaSelo = () => {
  // id único por card (vários SVGs na página não podem repetir o mesmo id)
  const base = `pp-estrela-${useId().replace(/:/g, "")}`;
  const grad = `${base}-e`;
  const fundo = `${base}-f`;
  return (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
    <circle cx="6" cy="6" r="6" fill={`url(#${fundo})`} />
    <g transform="translate(2 2)">
    <path
      d="M7.31698 3.05967C7.29603 2.99796 7.25746 2.94374 7.20604 2.90369C7.15463 2.86365 7.09261 2.83954 7.02764 2.83434L5.12731 2.68334L4.30498 0.863005C4.27879 0.804376 4.23619 0.754579 4.18233 0.719624C4.12846 0.684669 4.06563 0.666051 4.00142 0.666016C3.93721 0.66598 3.87436 0.68453 3.82045 0.719425C3.76655 0.754321 3.7239 0.804071 3.69764 0.862672L2.87531 2.68334L0.974978 2.83434C0.911129 2.8394 0.85009 2.86274 0.799162 2.90158C0.748235 2.94042 0.709575 2.99311 0.687809 3.05335C0.666042 3.11358 0.66209 3.17882 0.676426 3.24124C0.690762 3.30366 0.722778 3.36063 0.768644 3.40534L2.17298 4.77434L1.67631 6.925C1.66123 6.9901 1.66606 7.05823 1.69018 7.12055C1.7143 7.18287 1.7566 7.2365 1.81158 7.27448C1.86656 7.31247 1.93168 7.33305 1.99851 7.33356C2.06533 7.33407 2.13076 7.31448 2.18631 7.27734L4.00131 6.06734L5.81631 7.27734C5.87309 7.31504 5.94005 7.33444 6.00819 7.33295C6.07633 7.33145 6.14237 7.30913 6.19744 7.26898C6.25251 7.22883 6.29397 7.17278 6.31623 7.10836C6.3385 7.04395 6.3405 6.97426 6.32198 6.90867L5.71231 4.77534L7.22431 3.41467C7.32331 3.32534 7.35964 3.186 7.31698 3.05967Z"
      fill={`url(#${grad})`}
    />
    </g>
    <defs>
      <linearGradient id={fundo} x1="6" y1="0" x2="6" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF67B" />
        <stop offset="1" stopColor="#FFFECE" />
      </linearGradient>
      <linearGradient id={grad} x1="0.667969" y1="0.666016" x2="8.47211" y2="2.50421" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2E397E" />
        <stop offset="1" stopColor="#FF3FDC" />
      </linearGradient>
    </defs>
  </svg>
  );
};

// memo: ao digitar na busca ou carregar o próximo lote, só os cards novos/alterados renderizam (a lista pode ter centenas).
export const CardProduto = memo(function CardProduto({
  produto,
  indice = 0,
  atrasoBase = 0,
  as: Tag = "li",
  className = "",
  onClick,
}) {
  const { acelerador } = produto; // já calculado pelo adaptador (src/services/produtos.js)
  // O brilho do selo só toca depois que o card terminou de entrar (senão, na 1ª fileira, passava com o card ainda invisível)
  const [entrou, setEntrou] = useState(false);

  const interativoProps = onClick
    ? {
        role: "button",
        tabIndex: 0,
        onClick: () => onClick(produto),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick(produto);
          }
        },
      }
    : {};

  return (
    // Entrada por CSS (keyframe pp-entra), não por motion: com milhares de cards, layout/whileInView/exit por card
    // (um observer e uma medição de layout cada) eram o que travava a página.
    <Tag
      className={`pp-card ${acelerador ? "pp-card-acelerador" : ""} ${onClick ? "cursor-pointer" : ""} ${className}`.trim()}
      // cascata por coluna (até 6), para a fileira entrar da esquerda para a direita
      style={{ animationDelay: `${atrasoBase + (indice % 6) * 0.04}s` }}
      onAnimationEnd={(e) => e.target === e.currentTarget && !entrou && setEntrou(true)}
      {...interativoProps}
    >
      <div className="pp-card-texto">
        {acelerador && (
          <p className={`pp-card-selo ${entrou ? "pp-card-selo-brilho" : ""}`}>
            <span className="pp-card-selo-icone" aria-hidden="true">
              <EstrelaSelo />
            </span>
            Acelerador
          </p>
        )}
        {/* <p>, não <h3>: centenas de títulos de nível 3 sem um h2 acima poluem a hierarquia de títulos da página */}
        <p className="pp-card-nome">{produto.produto}</p>
      </div>
      <img
        className="pp-card-img"
        src={produto.img || "/images/indisponivel.jpg"}
        alt={produto.produto}
        width={152}
        height={152}
        loading="lazy"
        decoding="async"
        onError={aoFalharImagem}
      />
      <p className="pp-card-ean">
        <strong>EAN:</strong> {produto.ean}
      </p>
    </Tag>
  );
});
