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

export const MarcasSwiper = () => {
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

  const marcasPorSlide = isMobile ? 14 : 27;
  // const grupos = chunkArray(data, marcasPorSlide);
  const grupos = chunkArray(marcasArray, marcasPorSlide);

  // const marcaList = chunkArray(data, marcasPorSlide);

  return (
    <>
      {/* {loading ? ( */}
      {/* <Loading /> */}
      {/* ) : ( */}
      <motion.div className="swiper-div marcas-swiper-div" {...Animation()}>
        <button className="arrow-swiper custom-prev rotate-y-180 marcas-arrow-swiper " />
        <Swiper
          className="marcas-swiper"
          modules={[Navigation, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          rewind={true}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
        >
          {grupos.map((grupo, slideIndex) => (
            <SwiperSlide key={slideIndex} className="marcas-swiper-slide ">
              {({ isActive }) => (
                <div className="marcas-swiper-slide-wrapper ">
                  {/* Com integração  */}

                  {/* {grupo.map((marca, index) => {
                      const animIndex = index % 4;
                      // isActive && console.log(marca.marca + isActive)
                      if (!marca.img) return null;
                      return (
                        // marca.img && (
                        <motion.div
                          key={index}
                          {...MarcasAnimation({
                            delay: index / 10,
                            index,

                            isActiveAnimation: isActive,
                          })}
                        >
                          <div
                            className={` marcas-swiper-slide-wrapper-item floating animation-delay-${animIndex} ${
                              !isActive && "opacity-25"
                            }`}
                          >
                            <img
                              key={index}
                              src={`/images/marcas-participantes/${marca.marca}.jpg`}
                              // src={
                              //   marca.img
                              //     ? marca.img
                              //     : `/images/indisponivel.jpg`
                              // }
                              alt={marca.marca}
                              className={`marcas-swiper-slide-wrapper-item-img`}
                            />
                          </div>
                        </motion.div>
                        // )
                      );
                    })} */}

                  {/* Fixo  */}

                  {grupo.map((marca, index) => {
                    const animIndex = index % 4;
                    return (
                      <motion.div
                        key={index}
                        {...MarcasAnimation({
                          delay: index / 10,
                          index,

                          isActiveAnimation: isActive,
                        })}
                      >
                        <div
                          className={` marcas-swiper-slide-wrapper-item   ${
                            !isActive && "opacity-25"
                          }`}
                        >
                          <img
                            key={index}
                            src={`/images/marcas-participantes/${marca.url}.webp`}
                            alt={marca.name}
                            className={`marcas-swiper-slide-wrapper-item-img`}
                          />
                        </div>
                      </motion.div>
                      // )
                    );
                  })}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="arrow-swiper custom-next marcas-arrow-swiper" />
      </motion.div>
      {/* )} */}
    </>
  );
};
