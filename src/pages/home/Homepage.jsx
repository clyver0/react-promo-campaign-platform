import { useEffect } from "react";
import Swal from "sweetalert2";
import { BottomBar } from "../../Components/home/BottomBar";
import { AssistaAoVideo } from "./sections/assista-ao-video/AssistaAoVideo";
import { ChancesEmDobro } from "./sections/chances-em-dobro/ChancesEmDobro";
import { ComoParticipar } from "./sections/como-participar/ComoParticipar";
import { Premios } from "./sections/premios/Premios";
import { useVideo } from "./hooks/useVideo";
import api from "../../services/api";
import { Hero } from "./sections/hero/Hero";

export const Homepage = () => {
  const { embed, campanha, pronto } = useVideo();

  useEffect(() => {
    if (!pronto || !campanha) return;

    let vivo = true;
    const agora = new Date();
    const dtFimCampanha = campanha.data_fim_campanha
      ? new Date(campanha.data_fim_campanha.replaceAll("-", "/") + " 23:59:59")
      : null;

    api.get("/winner").then((winners) => {
      if (!vivo) return;

      const temPremioFinal = winners?.some(
        (premioFinal) => premioFinal.nome_premio === "Moto",
      );

      let modalImg = null;

      if (temPremioFinal && agora > dtFimCampanha) {
        modalImg = "/images/modals/campanha-encerrada-ganhadores.webp";
      } else if (dtFimCampanha && agora > dtFimCampanha) {
        modalImg = "/images/modals/campanha-encerrada.webp";
      }

      if (modalImg) {
        Swal.fire({
          showConfirmButton: false,
          background: "transparent",
          title: "",
          showCloseButton: true,
          html: `
              <img class="cursor-pointer mx-auto w-full"
                   src="${modalImg}"
                   alt="Aviso"
                   onclick="document.querySelector('.swal2-close').click()">
            `,
        });
      }
    });

    return () => {
      vivo = false;
    };
  }, [pronto, campanha]);

  return (
    <div className="mx-auto w-full max-w-[1920px] lg:[container-type:inline-size]">
      <main
        id="homepage"
        className="flex w-full flex-col bg-pri-900 max-[1023px]:pb-24 lg:[font-size:calc(100cqi/136.6)]"
      >
        <Hero />
        <ComoParticipar />
        <Premios />
        <ChancesEmDobro />
        {embed ? <AssistaAoVideo embed={embed} /> : null}
        <BottomBar />
      </main>
    </div>
  );
};
