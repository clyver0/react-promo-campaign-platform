import { useState, useMemo } from "react";
// import { useEffect } from "react";
// import api from "../services/api";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import { useLocation } from "react-router-dom";
// import { Loading } from "./Loading";
import { bannersIndustria } from "../data/bannersIndustria";

export const BannerIndustria = () => {
  // const [banners, setBanners] = useState([]);
  // const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const marcaFromUrl = queryParams.get("marca")?.toLowerCase() || "";
  const [marcaFilter, setMarcaFilter] = useState(marcaFromUrl);
  // const url = windows.location.hostname;

  // // Função para filtrar banners válidos
  // const filterValidBanners = (banners) => {
  //   const todayDate = new Date();
  //   return banners.filter((banner) => {
  //     const startDate = new Date(
  //       banner.data_inicio_exibe_site.replaceAll("-", "/") + " 00:00:01",
  //     );
  //     const endDate = new Date(
  //       banner.data_fim_exibe_site.replaceAll("-", "/") + " 23:59:59",
  //     );
  //     return startDate <= todayDate && todayDate <= endDate;
  //   });
  // };

  // useEffect(() => {
  //   api
  //     .get("/industry-banners")
  //     .then((response) => {
  //       const validBanners = filterValidBanners(response);
  //       setBanners(validBanners);
  //     })
  //     .catch((err) => {
  //       console.error("Ocorreu um erro ao buscar os banners:", err);
  //     })
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, []);

  const filteredData = useMemo(() => {
    const filter = marcaFilter?.trim().toLowerCase();

    return bannersIndustria.filter((item) => {
      if (!filter) return true;

      return item.marca?.trim().toLowerCase() === filter;
    });
  }, [marcaFilter]);

  const renderBanners = (filteredBanners, className) => {
    return (
      <div className={`${className} w-full! justify-center flex-col items-center`}>
        <Swiper
          id="banner"
          className="w-full! my-3 max-w-7xl flex! gap-4! flex-col! [&_.swiper-pagination]:static! [&_.swiper-pagination]:mt-3! [&_.swiper-pagination]:flex! [&_.swiper-pagination]:flex-wrap! [&_.swiper-pagination]:justify-center! [&_.swiper-pagination]:items-center! [&_.swiper-pagination]:gap-1.5! [&_.swiper-pagination]:w-full! [&_.swiper-pagination-bullet]:m-0! [&_.swiper-pagination-bullet]:shrink-0! "
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={0}
          centeredSlides={true}
          parallax={true}
          grabCursor={true}
          effect={"fade"}
          slidesPerView={1}
          navigation={{
            prevEl: "#banner .swiper-button-prev",
            nextEl: "#banner .swiper-button-next",
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet",
          }}
        >
          {filteredBanners.map((item, index) => (
            <SwiperSlide
              key={index}
              className="bg-cont-bg-pri backdrop-blur-lg rounded-lg shadow-cont-mix-pri before:bg-stroke-before flex! justify-center items-center w-full!"
            >
              <img
                className={`w-full! mx-auto rounded-lg! overflow-hidden block h-auto`}
                // src={`${url}/${item.caminho_arquivo}`}
                src={item.caminho_arquivo}
                alt={item.marca ? `Banner ${item.marca}` : "Banner Industria"}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  };

  const bannersMobile = filteredData.filter((item) => item.layout === "M");
  const bannersDesktop = filteredData.filter((item) => item.layout === "D");

  // if (isLoading) return <Loading />;

  return (
    <div className="w-full flex flex-col">
      {bannersDesktop.length > 0 &&
        renderBanners(bannersDesktop, "hidden! md:flex!")}
      {bannersMobile.length > 0 &&
        renderBanners(bannersMobile, "flex! md:hidden!")}
    </div>
  );
};
