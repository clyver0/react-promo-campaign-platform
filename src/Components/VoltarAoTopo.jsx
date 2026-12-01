import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

// Botão flutuante "voltar ao topo" no visual do tema (gradiente dourado do Button + borda/sombra dourada).
// Aparece depois de rolar `aPartirDe` vezes a altura da tela. Ao voltar, opcionalmente foca `focarSeletor`
// (ex.: o campo de busca), sem novo salto de rolagem.
export const VoltarAoTopo = ({ aPartirDe = 1.5, focarSeletor }) => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    let quadro = null;
    const aoRolar = () => {
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = null;
        setVisivel(window.scrollY > window.innerHeight * aPartirDe);
      });
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => {
      window.removeEventListener("scroll", aoRolar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [aPartirDe]);

  const voltar = () => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    if (focarSeletor) document.querySelector(focarSeletor)?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={voltar}
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      className={`voltar-ao-topo ${visivel ? "voltar-ao-topo-visivel" : ""}`}
    >
      <FaArrowUp aria-hidden="true" />
    </button>
  );
};
