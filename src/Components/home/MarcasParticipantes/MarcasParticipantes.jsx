// import Swal from "sweetalert2";
import { Button } from "../../Button";
import { Title } from "../../Title";
import { MarcasSwiper } from "./MarcasSwiper";
import { Detalhe } from "../Detalhe";
import { useTrackSection } from "../../../data/useTrackSection";
import { MarcasList } from "./MarcasList";
import { useIsMobile } from "../../../data/useIsMobile";
import { SectionFooter } from "../../SectionFooter";

export const MarcasParticipantes = () => {
  const { isMobile } = useIsMobile(768);

  // const { ref } = useTrackSection();
  return (
    <section
      // ref={ref}
      id="marcas-participantes"
      className="section-home section-home-secondary marcas-section"
    >
      {/* <Detalhe
        type="4-pri"
        className="-left-[5%] md:left-[2%] top-[15%] md:top-[15%]"
      />
      <Detalhe
        type="1-pri"
        className=" -right-[5%] md:right-[2%] bottom-[5%] md:bottom-[5%]"
      /> */}
      <div className="wrapper-home wrapper-marcas">
        <Title
          nivel={2}
          alt="Marcas Participantes"
          color="secondary"
          titleImg="images/titles/marcas-participantes.webp"
          className="title-marcas"
        />
        <div className="marcas-content">
          <h3 className="text-marcas text-highlight-marcas ">
            Ganhe 4 números da sorte e 4 chances a cada 2 produtos participantes
            acumulados.*
          </h3>

          <MarcasSwiper
            getMarcaLink={(marca) =>
              `/produtos-participantes/?marca=${encodeURIComponent(marca.marca.toLowerCase())}`
            }
          />
          {/* {isMobile ? <MarcasSwiper /> : <MarcasList />} */}
        </div>
      </div>
      <SectionFooter color="sec"/>
    </section>
  );
};
