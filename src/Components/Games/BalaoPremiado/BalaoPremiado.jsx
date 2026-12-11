import { useState } from "react";
import Swal from "sweetalert2";
import { motion } from "motion/react";

const receitasIniciais = [
  {
    id: 1,
    image: "/gameficacao/balão/caixinha_fechada.webp",
    modal: "/gameficacao/balão/caixinha_fechada.webp",
    alt: "Receita 1",
  },
  {
    id: 2,
    image: "/gameficacao/balão/caixinha_fechada.webp",
    modal: "/gameficacao/balão/caixinha_fechada.webp",
    alt: "Receita 2",
  },
  {
    id: 3,
    image: "/gameficacao/balão/caixinha_fechada.webp",
    modal: "/gameficacao/balão/caixinha_fechada.webp",
    alt: "Receita 3",
  },
  {
    id: 4,
    image: "/gameficacao/balão/caixinha_fechada.webp",
    modal: "/gameficacao/balão/caixinha_fechada.webp",
    alt: "Receita 4",
  },
];

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const LINK_PREMIO = "https://card.linkpremiocard.com/onboarding";

export const BalaoPremiado = ({ handleGamificacao, chances, isLoading }) => {
  const [receitasVisiveis, setReceitasVisiveis] = useState(() =>
    shuffle(receitasIniciais),
  );

  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [shuffling, setShuffling] = useState(false);

  const jogoBloqueado =
    isLoading || loading || shuffling || selectedId !== null || chances <= 0;

  async function executarShuffle() {
    setShuffling(true);

    let ordemAtual = [...receitasVisiveis];

    for (let i = 0; i < 7; i++) {
      const novaOrdem = [...ordemAtual];

      // Escolhe duas posições diferentes
      const primeira = Math.floor(Math.random() * 4);
      let segunda = Math.floor(Math.random() * 4);

      while (segunda === primeira) {
        segunda = Math.floor(Math.random() * 4);
      }

      // Troca os dois itens
      [novaOrdem[primeira], novaOrdem[segunda]] = [
        novaOrdem[segunda],
        novaOrdem[primeira],
      ];

      ordemAtual = novaOrdem;

      setReceitasVisiveis(novaOrdem);

      // Tempo entre cada troca
      await delay(280);
    }

    setShuffling(false);
  }

  async function selecionarReceita(receita, event) {
    if (jogoBloqueado) {
      return;
    }

    event?.currentTarget?.blur();
    setHoveredId(null);
    setSelectedId(receita.id);
    setLoading(true);

    try {
      /*
       * Modal de aguarde
       */
      Swal.fire({
        showConfirmButton: false,
        showCloseButton: false,
        allowOutsideClick: false,
        allowEscapeKey: false,

        html: `
          <img
            class="mx-auto block w-[60%] wiggle"
            src="/gameficacao/balão/caixinha_aberta.webp"
            alt="${receita.alt}"
          />
        `,

        customClass: {
          popup: "bg-transparent! backdrop-blur-none! overflow-hidden!",
          htmlContainer: "overflow-hidden!",
        },

        didOpen: (popup) => {
          popup.style.overflow = "hidden";

          const htmlContainer = popup.querySelector(".swal2-html-container");

          if (htmlContainer) {
            htmlContainer.style.overflow = "hidden";
          }
        },
      });

      const data = await handleGamificacao();

      if (!data) {
        setSelectedId(null);
        return;
      }

      Swal.close();

      /*
       * Modal do resultado
       */
      await Swal.fire({
        showConfirmButton: false,
        showCloseButton: true,
        width: "auto",
        padding: 0,

        html: `
          <img
            class="mx-auto block w-auto max-w-[90vw] sm:max-w-md max-h-[85vh] object-contain cursor-pointer rounded-2xl"
            src="data:image/png;base64,${data.modal}"
            alt=""
          />
        `,

        customClass: {
          popup: "bg-transparent! backdrop-blur-none! shadow-none! w-auto! max-w-[92vw]! p-0!",
          closeButton: "!top-2 !right-2 !w-10 !h-10 !rounded-full !bg-black/55 hover:!bg-black/80 !text-white !text-2xl !flex !items-center !justify-center !transition",
        },

        didOpen: (popup) => {
          const premioGanho =
            data.premio !== false &&
            data.premio !== null &&
            data.premio !== undefined;

          popup.style.cursor = "pointer";

          popup.addEventListener("click", (event) => {
            if (
              event.target instanceof Element &&
              event.target.closest(".swal2-close")
            ) {
              return;
            }

            if (premioGanho) {
              window.open(LINK_PREMIO, "_blank", "noopener,noreferrer");
            }

            Swal.close();
          });
        },
      });

      setSelectedId(null);
      setHoveredId(null);

      await executarShuffle();
    } catch (error) {
      console.error(error);

      setSelectedId(null);
      setHoveredId(null);
      setShuffling(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative mt-10 mb-12 w-full overflow-visible">
      <div
        className="
          mx-auto
          grid
          aspect-square
          w-full
          max-w-[500px]
          grid-cols-2
          grid-rows-2
          gap-4

          md:flex
          md:aspect-auto
          md:max-w-none
          md:items-center
          md:justify-center
          md:gap-6
        "
      >
        {receitasVisiveis.map((receita) => {
          const selected = selectedId === receita.id;
          const hovered = !jogoBloqueado && hoveredId === receita.id;

          return (
            <motion.button
              key={receita.id}
              type="button"
              disabled={jogoBloqueado}
              layout
              transition={{
                layout: {
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              animate={{
                scale: selected ? 1.08 : hovered ? 1.1 : 1,
                rotate: hovered ? 4 : 0,
              }}
              whileTap={
                !jogoBloqueado
                  ? {
                      scale: 0.95,
                    }
                  : undefined
              }
              onPointerEnter={(event) => {
                if (!jogoBloqueado && event.pointerType !== "touch") {
                  setHoveredId(receita.id);
                }
              }}
              onPointerLeave={() => {
                setHoveredId((prev) => (prev === receita.id ? null : prev));
              }}
              className={` box-card relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[24px] border-[2.5px] border-white/50 bg-white p-1.5 shadow-[0px_0px_27.6px_#FFEE9D] outline-none transition-[border-color,box-shadow,filter] duration-300 disabled:cursor-not-allowed md:w-1/4 md:max-w-[260px] ${chances <= 0 ? "grayscale" : "hover:brightness-110"} `}
              onClick={(event) => selecionarReceita(receita, event)}
            >
         
              {/* Brilho superior do quadro */}
              <div className="card-glow-overlay" />
              {/* Brilho que aparece no hover */}
              <div className="card-shine" />
              {/* Presente original */}
              <motion.img
                src={receita.image}
                alt={receita.alt}
                className="
    floating
    box-img
    pointer-events-none
    relative
    z-[2]
    h-[90%]
    w-[90%]
    object-contain
  "
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
