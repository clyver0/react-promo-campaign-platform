import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IoClose } from "react-icons/io5";
import { FaMagnifyingGlassMinus, FaMagnifyingGlassPlus } from "react-icons/fa6";
import { EstrelaSelo } from "./CardProduto";

const aoFalharImagem = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = "/images/indisponivel.jpg";
};

export const ModalProduto = ({ produto, onClose }) => {
  const [zoomAtivo, setZoomAtivo] = useState(false);
  const [origem, setOrigem] = useState({ x: 50, y: 50 });
  const fecharRef = useRef(null);

  useEffect(() => {
    if (!produto) return;
    setZoomAtivo(false);
    setOrigem({ x: 50, y: 50 });

    const overflowAnterior = document.body.style.overflow;
    const paddingRightAnterior = document.body.style.paddingRight;
    const larguraScrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (larguraScrollbar > 0) {
      document.body.style.paddingRight = `${larguraScrollbar}px`;
    }
    fecharRef.current?.focus();

    const aoTeclar = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", aoTeclar);

    return () => {
      document.body.style.overflow = overflowAnterior;
      document.body.style.paddingRight = paddingRightAnterior;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [produto, onClose]);

  const atualizarOrigem = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigem({ x, y });
  };

  return (
    <AnimatePresence>
      {produto && (
        <motion.div
          className="pp-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pp-modal-titulo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className={`pp-modal-card ${produto.acelerador ? "pp-card-acelerador" : ""}`}
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={fecharRef}
              type="button"
              className="pp-modal-fechar"
              onClick={onClose}
              aria-label="Fechar detalhes do produto"
            >
              <IoClose />
            </button>

            <div className="pp-card-texto">
              {produto.acelerador && (
                <p className="pp-card-selo pp-card-selo-brilho">
                  <span className="pp-card-selo-icone" aria-hidden="true">
                    <EstrelaSelo />
                  </span>
                  Acelerador
                </p>
              )}
              <h2 id="pp-modal-titulo" className="pp-modal-nome">
                {produto.produto}
              </h2>
            </div>

            <div
              className={`pp-modal-img-wrap ${zoomAtivo ? "is-zoomed" : ""}`}
              onClick={(e) => {
                atualizarOrigem(e);
                setZoomAtivo((z) => !z);
              }}
              onMouseMove={(e) => {
                if (zoomAtivo) atualizarOrigem(e);
              }}
              onMouseLeave={() => setZoomAtivo(false)}
              title={zoomAtivo ? "Clique para reduzir o zoom" : "Clique para dar zoom na imagem"}
            >
              <img
                className="pp-modal-img"
                src={produto.img || "/images/indisponivel.jpg"}
                alt={produto.produto}
                style={{
                  transformOrigin: `${origem.x}% ${origem.y}%`,
                  transform: zoomAtivo ? "scale(2)" : "scale(1)",
                }}
                onError={aoFalharImagem}
              />
              <span className="pp-modal-zoom-badge" aria-hidden="true">
                {zoomAtivo ? <FaMagnifyingGlassMinus /> : <FaMagnifyingGlassPlus />}
              </span>
            </div>

            <p className="pp-modal-ean">
              <strong>EAN:</strong> {produto.ean}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
