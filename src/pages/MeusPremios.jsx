import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AccordionPremios } from "../Components/MeusPremios/AccordionPremios.jsx";
import { Title } from "../Components/Title.jsx";
import api from "../services/api.js";

export const MeusPremios = () => {
  const [openPremiosGanhos, setOpenPremiosGanhos] = useState(true);
  const [openPremios, setOpenPremios] = useState(true);
  const premiosDisponiveis = [{
    title: "prêmio instantâneo",
    img: "/images/telas-internas/meus-premios/premio-200.webp",},{
    title: "prêmio instantâneo",
    img: "/images/telas-internas/meus-premios/premio-200.webp",},{
    title: "prêmio instantâneo",
    img: "/images/telas-internas/meus-premios/premio-200.webp",}]

  const { data: premios = [] } = useQuery({
    queryKey: ["awards"],
    queryFn: async () => {
      // const data = [];
      const data = await api.get("/award");
      return Array.isArray(data) ? data : [];
    },
  });

  const qtdPremios = premios.length;
  const premiosGanhos = premios
    .map(({ desc_premio }) => {
      if (desc_premio?.toString() !== "200") return null;

      return {
        title: "prêmio instantâneo",
        img: "/images/telas-internas/meus-premios/premio-200.webp",
      };
    })
    .filter(Boolean);
  const temPremiosGanhos = premiosGanhos.length > 0;

  const handleOpenPremiosGanhos = () => {
    setOpenPremiosGanhos(!openPremiosGanhos);
  };

  const handleOpenPremios = () => {
    setOpenPremios(!openPremios);
  };

  return (
    <section id="meus-premios" className="main-internas">
      <Title
        titleImg="/images/titles/meus-premios.webp"
        alt="Meus Prêmios"
        className=""
      />
      {temPremiosGanhos && (
        <p className="text-2xl -mt-2 text-left font-title  font-black text-white">
          Você tem{" "}
          <span className="drop-shadow-medium-sm text-pri-highlight text-4xl">
            {qtdPremios}
          </span>{" "}
          {qtdPremios === 1 ? "prêmio!" : "prêmios!"}
        </p>
      )}

      <div className="w-full flex flex-col gap-12 max-w-5xl">
        {temPremiosGanhos ? (
          <AccordionPremios
            onClick={handleOpenPremiosGanhos}
            open={openPremiosGanhos}
            premios={premiosGanhos}
            titleButton="Você já ganhou!"
            showActions={false}
            className="meus-premios-accordion-primary"
          />
        ) : (
          <div className="flex w-full flex-col items-center justify-center gap-4">
            <p className="text-white text-xl text-center">
              {`Parece que você ainda não tem prêmios... :(`}{" "}
            </p>
          </div>
        )}

        <AccordionPremios
          onClick={handleOpenPremios}
          open={openPremios}
          premios={premiosDisponiveis}
          titleButton="Você ainda pode ganhar:"
          className={temPremiosGanhos ? "meus-premios-accordion-secondary" : "meus-premios-accordion-primary"}
        />
      </div>
    </section>
  );
};
