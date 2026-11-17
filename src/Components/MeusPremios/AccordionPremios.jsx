import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";
import { Accordion } from "../Accordion";
import { Button } from "../Button";
import { useGame } from "../../hooks/useGame.js";
import Container from "../Container";

export const AccordionPremios = ({
  open,
  onClick,
  premios = [],
  titleButton = "Você ainda pode ganhar:",
  showActions = true,
  className="",
}) => {
  const { gameFinalizado } = useGame();

  return (
    <div>
      <Accordion
        titleButton={titleButton}
        open={open}
        onClick={onClick}
        headerClass={`meus-premios-header text-pri-highlight ${open ? "mb-8" : ""}`}
        className={`meus-premios-accordion ${className}`}
      >
        <section id="meus-premios" className={`h-auto flex flex-col `}>
          <div className="swiper-div gap-8  " {...Animation()}>
            <button className="arrow-swiper premios-prev  rotate-y-180  " />
            <Swiper
              className={`swiper-meus-premios  mt-4  ${premios.length < 6 ? " !mx-auto flex! items-center! justify-center! " : ""}`}
              modules={[Navigation, Autoplay]}
              spaceBetween={24}
              slidesPerView={1.5}
              rewind={true}
              navigation={{
                prevEl: " .premios-prev",
                nextEl: " .premios-next",
              }}
              breakpoints={{
                520: {
                  slidesPerView: 4,
                },
                768: {
                  slidesPerView: 5,
                },
                1400: {
                  slidesPerView: 6,
                },
              }}
            >
              {premios.map((card, index) => (
                <SwiperSlide
                  key={index}
                  className={` !w-fit ${premios.length < 6 ? " flex! items-center! !mx-auto justify-center!" : ""}  `}
                >
                  {/* Ajustar classes */}
                  <Container delay={(index+1)/10} className="w-fit! p-2 shadow-cont-pri">
                    <img
                      className="w-40 aspect-square object-contain h-auto  "
                      src={card.img}
                      alt={card.title}
                    />
                  </Container>
                </SwiperSlide>
              ))}
            </Swiper>
            <button className="arrow-swiper premios-next " />
          </div>
        </section>
      </Accordion>
      {showActions && !gameFinalizado && (
        <div className="flex flex-col items-center justify-center w-full mt-6 gap-4 text-xl">
          <p className=" text-center text-pri-text">
            {" "}
            <span className="text-pri-highlight">
              Jogue para concorrer a diversos prêmios
            </span>{" "}
            ou{" "}
            <span className="text-pri-highlight">
              faça mais compras e aumente suas chances!
            </span>{" "}
          </p>
          <div className="flex flex-col md:flex-row gap-8 w-full items-center justify-center">
            {/* <Button
            icon
            title='Cadastrar'
            fill="outline"
            color="secondary"
            link='/cadastrar-cupons/'> Cadastrar cupom</Button> */}

            <Button
              icon
              title="Cadastrar"
              className="w-fit"
              linkClass="w-fit"
              color="primary"
              link={"/game/"}
            >
              {"Jogar Caixinha Surpresa"}
            </Button>

            <Button
              icon
              title="Cadastrar"
              color="primary"
              fill="outline"
              className="w-fit"
              linkClass="w-fit"
              link={"/lojas-participantes/"}
            >
              {"Ver Lojas Participantes"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
