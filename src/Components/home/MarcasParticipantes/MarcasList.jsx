// import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import { Grid, Pagination, Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import api from "../../../services/api";
import { motion } from "motion/react";
import { Animation, MarcasAnimation } from "../../../data/Animation";
import { chunkArray } from "../../../data/chunkArray";
import { useIsMobile } from "../../../data/useIsMobile";
import { Link } from "react-router-dom";
import { Loading } from "../../Loading";
import { marcasArray } from "./marcasArray";

export const MarcasList = () => {
  const { isMobile } = useIsMobile(768);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   // Carrega os dados apenas uma vez
  //   const fetchData = async () => {
  //     try {
  //       const response = await api.get("/marcas");
  //       const filteredResponse = response.filter((marca) => marca.img);
  //       setData(filteredResponse || []);
  //     } catch (error) {
  //       console.error("Erro ao buscar dados:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchData();
  // }, []);


  // const marcas = data;

  return (
    <div className="marcas-list-wrapper  ">
      {/* {loading ? (
        <Loading classNameIcon="marcas-loading" />
      ) : ( */}

{/* Versão com integração  */}

        {/* <>
          {marcas.map((marca, index) => {
            const animIndex = index % 4;
            if (!marca.img) return null;
            return (
              <motion.div
                {...HomeAnimation(index / 10)}
                className="marcas-list-img "
                key={index}
              >
                <img
                  key={index}
                  src={marca.img ? marca.img : `/images/indisponivel.jpg`}
                  alt={marca.marca}
                  className={`marcas-list-img`}
                />
              </motion.div>
            );
          })}
        </> */}


        {/* Versão fixa  */}

        

          {marcasArray.map((marca, index) => {
            const animIndex = index % 4;
            return (
              <motion.div
                {...Animation(index / 10)}
                className={`marcas-list-img shadow-neon-xs`}
                key={index}
              >
                <img
                  key={index}
                  src={`/images/marcas-participantes/${marca.url}.webp`}
                  alt={marca.name}
                  className={`marcas-list-img`}
                />
              </motion.div>
            );
          })}
 


      {/* )} */}
    </div>
  );
};
