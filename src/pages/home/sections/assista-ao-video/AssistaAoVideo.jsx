import { useState } from "react";
import { useTrackSection } from "../../../../data/useTrackSection";

const IMG = "/images/home/assista-ao-video";

function Titulo() {
  return (
    <h2 className="m-0">
      <img
        className="h-auto w-[419px] max-w-none shrink-0 lg:w-[41.9em]"
        src={`${IMG}/titulo.webp`}
        alt="Assista ao Vídeo"
      />
    </h2>
  );
}

function enderecoComAutoplay(embed) {
  try {
    const destino = new URL(embed);
    destino.searchParams.set("autoplay", "1");
    return destino.toString();
  } catch {
    return embed;
  }
}

export const AssistaAoVideo = ({ embed }) => {
  const { ref } = useTrackSection();
  const [tocando, setTocando] = useState(false);

  return (
    <section
      ref={ref}
      id="video"
      className="relative flex w-full flex-col items-center gap-12 overflow-hidden rounded-[12px] bg-[url('/images/home/assista-ao-video/bg.webp')] bg-cover bg-center bg-no-repeat px-4 pt-28 pb-12 shadow-[0_4px_0_0_var(--color-sec-500),0_16px_64px_0_var(--color-pri-900)] lg:gap-[6.4em] lg:rounded-[3.2em] lg:px-[6.4em] lg:pt-[8em] lg:pb-[6.4em] lg:shadow-[0_0.4em_0_0_var(--color-sec-500),0_1.6em_6.4em_0_var(--color-pri-900)]"
    >
      <Titulo />

      <div className="relative aspect-[343/199] w-full max-w-[768px] overflow-hidden rounded-2xl shadow-[0_4px_0_0_var(--color-sec-100),0_16px_64px_0_var(--color-cont-shadow-pri-blur)] lg:max-w-[76.8em] lg:rounded-[1.6em] lg:shadow-[0_0.4em_0_0_var(--color-sec-100),0_1.6em_6.4em_0_var(--color-cont-shadow-pri-blur)]">
        {tocando ? (
          <iframe
            className="absolute inset-0 size-full"
            src={enderecoComAutoplay(embed)}
            title="Vídeo promocional da campanha"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="absolute inset-0 flex cursor-pointer items-center justify-center border-0 bg-transparent p-0"
            onClick={() => setTocando(true)}
            aria-label="Assistir ao vídeo"
          >
            <img className="absolute inset-0 size-full object-cover" src={`${IMG}/poster.webp`} alt="" />
            <span className="absolute inset-0 bg-black/75" />
            <img className="relative h-12 w-[68px]" src={`${IMG}/play.svg`} alt="" />
          </button>
        )}
      </div>
    </section>
  );
};
