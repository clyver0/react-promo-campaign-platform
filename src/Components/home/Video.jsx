import { Title } from "../Title";
import { Button } from "../Button";
import { Detalhe } from "./Detalhe";
import { useTrackSection } from "../../data/useTrackSection";
import { SectionFooter } from "../SectionFooter";
import Container from "../Container"

export const Video = ({ linkVideo }) => {
  const token = localStorage.getItem("token");
  const { ref } = useTrackSection();

  return (
    <section
      ref={ref}
      id="video"
      className="section-home bg-sec video-section "
    >
      <div className="wrapper-home">
        <Title
          nivel={2}
          alt="Assista ao Vídeo"
          titleImg="images/titles/assista-ao-video.webp"
          className="title-video"
        />
       
        <Container className="p-0 video-iframe before:bg-none! before:bg-alt-pink"> <iframe
          title="Vídeo promocional da campanha"
          className="video-iframe  "
          src={linkVideo}
          // src="https://www.youtube.com/embed/s__t4kD80SE"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          rel="preconnect"
        ></iframe></Container>
      </div>
      <SectionFooter />
    </section>
  );
};
