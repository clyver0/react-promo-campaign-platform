import { useId } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import api from "../../../services/api";
import { motion } from "motion/react";
import { Animation, MarcasAnimation } from "../../../data/Animation";
import { chunkArray } from "../../../data/chunkArray";
import { Loading } from "../../Loading";
import { Link } from "react-router-dom";

export const MarcasSwiper = ({
  params = {},
  className = "swiper-div marcas-swiper-div",
  slideClassName = "marcas-swiper-slide",
  slideWrapperClassName = "",
  itemClassName = "marcas-swiper-slide-wrapper-item floating",
  imageClassName = "marcas-swiper-slide-wrapper-item-img",
  getMarcaLink = (marca) =>
    `/produtos-participantes/?marca=${encodeURIComponent(marca.marca.toLowerCase())}`,
}) => {
  const swiperId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const {
    data: marcas = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["marcas", params],
    queryFn: async () => {
      const response = await api.get("/marcas", { params });
      return response.filter((marca) => marca.img);
    },
  });

  if (isLoading) return <Loading />;
  if (isError) {
    return (
      <p className="text-pri-text">
        Não foi possível carregar.
      </p>
    );
  }

  const grupos = chunkArray(marcas, 14);

  return (
    <motion.div className={className} {...Animation()}>
      <button
        className={`arrow-swiper custom-prev custom-prev-${swiperId} rotate-y-180`}
      />
      <Swiper
        className="marcas-swiper"
        modules={[Navigation]}
        spaceBetween={10}
        slidesPerView={1}
        rewind={true}
        navigation={{
          prevEl: `.custom-prev-${swiperId}`,
          nextEl: `.custom-next-${swiperId}`,
        }}
      >
        {grupos.map((grupo, slideIndex) => (
          <SwiperSlide key={slideIndex} className={slideClassName}>
            {({ isActive }) => (
              <div
                className={`marcas-swiper-slide-wrapper ${slideWrapperClassName}`}
              >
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
                        className={[
                          itemClassName,
                          `animation-delay-${animIndex}`,
                          !isActive && "opacity-25",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        {getMarcaLink ? (
                          <Link to={getMarcaLink(marca)} className="block w-full h-full">
                            <img
                              src={marca.img}
                              alt={marca.marca}
                              className={imageClassName}
                            />
                          </Link>
                        ) : (
                          <img
                            src={marca.img}
                            alt={marca.marca}
                            className={imageClassName}
                          />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        className={`arrow-swiper custom-next custom-next-${swiperId} marcas-arrow-swiper`}
      />
    </motion.div>
  );
};
