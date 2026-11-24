import { useQuery } from "@tanstack/react-query";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import api from "../../../services/api";
import { motion } from "motion/react";
import { Animation, MarcasAnimation } from "../../../data/Animation";
import { chunkArray } from "../../../data/chunkArray";
import { Loading } from "../../Loading";

export const MarcasSwiper = () => {
  const {
    data: marcas = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["marcas"],
    queryFn: async () => {
      const response = await api.get("/marcas");
      return response.filter((marca) => marca.img);
    },
  });

  if (isLoading) return <Loading />;
  if (isError) {
    return (
      <p className="text-pri-text">
        Não foi possível carregar as marcas participantes.
      </p>
    );
  }

  const grupos = chunkArray(marcas, 14);

  return (
    <motion.div className="swiper-div marcas-swiper-div" {...Animation()}>
      <button className="arrow-swiper custom-prev rotate-y-180  " />
      <Swiper
        className="marcas-swiper"
        modules={[Navigation]}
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
                        className={`marcas-swiper-slide-wrapper-item floating animation-delay-${animIndex} ${
                          !isActive && "opacity-25"
                        }`}
                      >
                        <img
                          src={marca.img}
                          alt={marca.marca}
                          className="marcas-swiper-slide-wrapper-item-img"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="arrow-swiper custom-next marcas-arrow-swiper" />
    </motion.div>
  );
};
