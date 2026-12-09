import { Button } from "../Button";
import { Title } from "../Title";
import { Detalhe } from "./Detalhe";
import { SectionFooter } from "../SectionFooter";
import { useTrackSection } from "../../data/useTrackSection";
import { ProdutosAceleradoresSwiper } from "./ProdutosAceleradoresSwiper";

export const ProdutosAceleradores = () => {
  const { ref } = useTrackSection();

  return (
    <section
      id="produtos-aceleradores"
      ref={ref}
      className="section-home bg-pri"
    >
      {/* <Detalhe
        type="2-pri"
        className="left-[-5%] md:left-[2%] top-[15%] md:top-[15%]"
      />
      <Detalhe
        type="1-pri"
        className=" right-[-5%] md:right-[2%] bottom-[40%] md:bottom-[5%]"
      /> */}

      <div className="wrapper-home">
        <Title
          nivel={2}
          alt="Produtos Aceleradores"
          titleImg="images/titles/produtos-aceleradores.webp"
          className="title-produtos-aceleradores"
        />

        <h3 className="text-imp ">
          Na compra dos{" "}
          <span className="text-highlight-imp">produto acelerador</span>, <br />{" "}
          você ganha{" "}
          <span className="text-highlight-imp">o dobro de chances!</span>{" "}
        </h3>

        <ProdutosAceleradoresSwiper limite={50} />

        <div className="text-wrapper-imp-button  flex w-full flex-col-reverse md:flex-row ">
          <Button
            link="/produtos-participantes/"
            color="secondary"
            fill="outline"
            icon={true}
          >
            Ver todos os produtos participantes
          </Button>

          <Button
            link="/produtos-participantes/?aceleradores=true"
            color="secondary"
            icon={true}
          >
            Ver produtos aceleradores
          </Button>
        </div>
      </div>
      <SectionFooter />
    </section>
  );
};
