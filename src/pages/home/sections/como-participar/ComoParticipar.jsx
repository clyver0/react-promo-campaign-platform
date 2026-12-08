import { HashLink } from "react-router-hash-link";
import { motion } from "motion/react";
import { Button } from "../../../../Components/Button";
import { Title } from "../../../../Components/Title";
import { Animation } from "../../../../data/Animation";
import { useTrackSection } from "../../../../data/useTrackSection";
import { useIsMobile } from "../../../../data/useIsMobile";
import { SectionFooter } from "../../../../Components/SectionFooter";
import "./como-participar.css";

export const ComoParticipar = () => {
  const { isMobile } = useIsMobile(768);

  // const { ref } = useTrackSection();

  const token = localStorage.getItem("token");
  const cards = [
    {},
    {
      link: "/produtos-participantes/",
      hashLink: false,
    },
    {
      link: "/produtos-participantes/?impulsionador=true",
      hashLink: false,
    },
    { link: token ? "/cadastrar-compra/" : "/login/", hashLink: false },
    { link: token ? "/game/" : "/login/", hashLink: false },
    {},
  ];
  return (
    <section
      // ref={ref}
      id="como-participar"
      className={`section-home section-home-secondary`}
    >
      <Title
        alt="Como Participar"
        titleImg="images/titles/como-participar.webp"
        className="title-como-participar"
      />

      <div className="max-w-xs md:max-w-3xl xl:max-w-5xl 2xl:max-w-6xl w-full justify-center items-center gap-16 flex flex-col">
        {cards.map((item, index) => {
          const urlPadrao = "/images/home/como-participar/";
          const linkDesk = "/images/home/como-participar/desk/";
          const nomeArquivo = `${index + 1}.webp`;

          const link = item.linkToken && token ? item.linkToken : item.link;

          return (
            <HashLink
              to={link || "#"}
              target={link ? (item.hashLink ? "_self" : "_blank") : undefined}
              key={index}
              onClick={(e) => {
                if (!link) {
                  e.preventDefault();
                }
              }}
            >
              <motion.img
                className={`w-full object-contain  ${
                  link
                    ? "hover:cursor-pointer hover:!brightness-150 hover:scale-105 ease-initial"
                    : "cursor-auto"
                } transition-all`}
                src={
                  isMobile
                    ? `${urlPadrao}${nomeArquivo}`
                    : `${linkDesk}${nomeArquivo}`
                }
                {...Animation()}
              />
            </HashLink>
          );
        })}
      </div>
      <SectionFooter color="sec"/>
    </section>
  );
};
