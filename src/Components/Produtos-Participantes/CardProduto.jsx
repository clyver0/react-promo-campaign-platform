import { memo, useState } from "react";
import { motion } from "motion/react";

// Card de produto — Figma mc-27: desktop 30123:6252 (acelerador) / 30123:6261 (normal), mobile 30123:6677 / 30123:6684.
// Acelerador ("I" em produto_participante) = fundo rosa sólido + selo "ACELERADOR"; normal = fundo translúcido.
const SUAVE = [0.22, 1, 0.36, 1];

const aoFalharImagem = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = "/images/indisponivel.jpg";
};

// memo: ao digitar na busca ou carregar o próximo lote, só os cards novos/alterados renderizam (a lista pode ter centenas).
export const CardProduto = memo(function CardProduto({ produto, indice = 0, atrasoBase = 0 }) {
  const acelerador = String(produto.produto_participante ?? "").trim().toUpperCase() === "I";
  // O brilho do selo só toca depois que o card terminou de entrar (senão, na 1ª fileira, passava com o card ainda invisível)
  const [entrou, setEntrou] = useState(false);

  return (
    <motion.li
      layout="position"
      className={`pp-card ${acelerador ? "pp-card-acelerador" : ""}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      // ao filtrar, quem sai encolhe e some; quem fica desliza para a nova posição (AnimatePresence popLayout na página)
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.12 } }}
      // cascata por coluna (até 6), para a fileira entrar da esquerda para a direita
      transition={{ duration: 0.3, ease: SUAVE, delay: atrasoBase + (indice % 6) * 0.04 }}
      onAnimationComplete={() => !entrou && setEntrou(true)}
    >
      <div className="pp-card-texto">
        {acelerador && (
          <p className={`pp-card-selo ${entrou ? "pp-card-selo-brilho" : ""}`}>
            <span className="pp-card-selo-icone" aria-hidden="true">
              <img src="/images/title-icon.svg" alt="" width={8} height={8} />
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
    </motion.li>
  );
});
