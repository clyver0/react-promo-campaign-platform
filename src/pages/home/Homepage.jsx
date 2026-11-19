import { Video } from "../../Components/home/Video";
import { ComoParticipar } from "./sections/como-participar/ComoParticipar";
import { Hero } from "./sections/hero/Hero";
import { Premios } from "./sections/premios/Premios";
import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import api from "../../services/api";
import { UiKit } from "../../Components/home/UiKit";
import { BottomBar } from "../../Components/home/BottomBar";
import { useIsMobile } from "../../data/useIsMobile";
import { useSiteInfo } from "../../data/siteInfo";
import { MarcasParticipantes } from "../../Components/home/MarcasParticipantes/MarcasParticipantes";
import { ProdutosAceleradores } from "../../Components/home/ProdutosAceleradores";

export const Homepage = () => {
  const [data, setData] = useState([]);
  const { video: siteVideo } = useSiteInfo();
  const { isMobile } = useIsMobile(768);
  const hostname = window.location.hostname;
  const isLocal = hostname.includes("localhost");
  const isHml = hostname.includes("rcmkt");
  const isPrd = !isLocal && !isHml;
  // const isPrd = true;

  useEffect(() => {
    api
      .get("/campaign")
      .then((data) => {
        setData(data);
        const agora = new Date();
        const dtFimCampanha = data.data_fim_campanha
          ? new Date(data.data_fim_campanha.replaceAll("-", "/") + " 23:59:59")
          : null;
        api.get("/winner").then((winners) => {
          const temPremioFinal = winners?.some(
            (premioFinal) => premioFinal.nome_premio === "Moto",
          );

          let modalImg = null;

          // if (temPremioFinal && agora > dtFimCampanha) {
          //   modalImg = "/images/modals/campanha-encerrada-ganhadores.webp";
          // } else
          if (isPrd && dtFimCampanha && agora > dtFimCampanha) {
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
                   onclick="window.location.href='/ganhadores/'">
            `,
            });
          }
        });
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);
      });
  }, []);

  return (
    <main id="homepage" className="flex flex-col-reverse ">
      <Video linkVideo={"https://www.youtube.com/embed/kQWkOsxds2w"} />
      {/* {siteVideo && <Video linkVideo={siteVideo} />} */}
      <ProdutosAceleradores />
      <MarcasParticipantes />
      <Premios />
      <ComoParticipar />
      {/* <UiKit/> */}
      <Hero />

      {!isMobile && <div />}
    </main>
  );
};
