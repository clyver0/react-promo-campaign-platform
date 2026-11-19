import { Button } from "../Button";
import { Title } from "../Title";
import { useContext, useState, useMemo, useEffect } from "react";
import { useTrackSection } from "../../data/useTrackSection";
import api from "../../services/api";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";
import { useIsMobile } from "../../data/useIsMobile";
import { Link } from "react-router-dom";
import { Detalhe } from "./Detalhe";
import { SectionFooter } from "../SectionFooter";

export const MarcasImpulsionadoras = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState();

  useEffect(() => {
    // Carrega os dados apenas uma vez
    const fetchData = async () => {
      try {
        const response = await api.get("/marcas", {
          params: { impulsionador: true },
        });
        const filteredResponse = response.filter((marca) => marca.img);
        setData(filteredResponse || []);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // const { ref } = useTrackSection();

  return (
    <section
      // ref={ref}
      id="produtos-aceleradores"
      className="section-home section-home-secondary"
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
          alt="Produtos Aceleradores"
          titleImg="images/titles/chances-em-dobro.webp"
          className="imp-title 2xl:w-125!"
        />

        <h3 className="text-imp ">
          Na compra dos {" "}
          <span className="text-highlight-imp">produto impulsionador</span>, <br /> você ganha{" "}
          <span className="text-highlight-imp">o dobro de chances!</span> {" "}

        </h3>

        <div className="swiper-swiper-div-marcas">
          {data.map((marca, index) => {
            const animIndex = index % 4;
            if (!marca.img) return null;

            return (
              <motion.div key={index} {...Animation(index / 10)}>
                <Link
                  to={`/produtos-participantes/?marca=${marca.marca.toLowerCase()}`}
                >
                  <img
                    key={index}
                    src={marca.img ? marca.img : `/images/indisponivel.jpg`}
                    alt={marca.marca}
                    className={` img-imp floating animation-delay-${animIndex}"
                  }`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-wrapper-imp-button  ">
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
            Ver produtos de chances em dobro
          </Button>
        </div>
      </div>
      <SectionFooter color="sec"/>
    </section>
  );
};
