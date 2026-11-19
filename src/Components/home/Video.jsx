import { Title } from "../Title";
import { Button } from "../Button";
import { Detalhe } from "./Detalhe";
import { useTrackSection } from "../../data/useTrackSection";
import { SectionFooter } from "../SectionFooter";

export const Video = ({ linkVideo }) => {
  const token = localStorage.getItem("token");
  const { ref } = useTrackSection();

  return (
    <section
    ref={ref}
      id="video"
      className="section-home bg-pri video-section "
    >
      <Detalhe
        type="2-pri"
        className="left-[-5%] md:left-[2%] top-[15%] md:top-[15%]"
      />
      <Detalhe
        type="1-pri"
        className=" right-[-5%] md:right-[2%] bottom-[40%] md:bottom-[5%]"
      />
      <div className="wrapper-home">
        <Title
          nivel={2}
          alt="Marcas Participantes"
          titleImg="images/titles/video.webp"
          className="h-20"
        />
        <iframe
          title="Vídeo promocional da campanha"
          className="video-iframe"
          src={linkVideo}
          // src="https://www.youtube.com/embed/s__t4kD80SE"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          rel="preconnect"
        ></iframe>
      </div>
      <SectionFooter/>
    </section>
  );
};

// <section
//   id="marcas-participantes"
//   className="section-home section-home-secondary"
// >
//   <div className="wrapper-home">
//     <Title
//       alt="Marcas Participantes"
//       titleImg="images/titles/marcas-participantes.webp"
//     />

//     <h3 className="text-marcas ">
//       A cada{" "}
//       <span className="text-highlight-marcas">produto participante</span>{" "}
//       comprado, você ganha{" "}
//       <span className="text-highlight-marcas">+4 números da sorte</span> e{" "}
//       <span className="text-highlight-marcas">+ 4 chances</span>*
//     </h3>

//     <MarcasSwiper />

//     <div className=" text-wrapper-marcas-button ">
//       <p className=" text-marcas-wrapper-button">
//         Não são todos os produtos das marcas participantes que geram números
//         da sorte e chances no balão.{" "}
//         <span className="text-highlight-marcas-wrapper-button">
//           {" "}
//           Confira os produtos participantes.{" "}
//         </span>
//       </p>
//       <Button link="/produtos-participantes/" fill="outline">
//         Lista de produtos participantes
//       </Button>
//     </div>
//   </div>
// </section>
