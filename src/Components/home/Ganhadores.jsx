import { useState } from "react";
import { GanhadoresSorteioFinal } from "../Ganhadores/GanhadoresSorteioFinal";
import { GanhadoresSorteioMensal } from "../Ganhadores/GanhadoresSorteioMensal";
import { GanhadoresInstantaneo } from "../Ganhadores/GanhadoresInstantaneo";
import { Title } from "../Title";

export const Ganhadores = () => {
  const [openSorteioFinal, setIsOpenSorteioFinal] = useState(false);
  const [openSorteioMensal, setIsOpenSorteioMensal] = useState(false);
  const [openInstantaneo, setIsOpenInstantaneo] = useState(false);



  const handleOpenSorteioFinal = () => {
    setIsOpenSorteioFinal(!openSorteioFinal);
    setIsOpenInstantaneo(false);
    setIsOpenSorteioMensal(false);
  };

  const handleOpenSorteioMensal = () => {
    setIsOpenSorteioMensal(!openSorteioMensal);
    setIsOpenSorteioFinal(false)
    setIsOpenInstantaneo(false);
  };

  const handleOpenInstantaneo = () => {
    setIsOpenInstantaneo(!openInstantaneo);
    setIsOpenSorteioFinal(false)
    setIsOpenSorteioMensal(false);
  };

  return (
    <section id="ganhadores" className="main-internas">

      <Title
        titleImg={"/images/titles/ganhadores.webp"}
        alt={"Ganhadores"}

      />

      <div className="content-internas">
        <GanhadoresInstantaneo
          open={openInstantaneo}
          onClick={handleOpenInstantaneo}
        />
        <GanhadoresSorteioMensal
          open={openSorteioMensal}
          onClick={handleOpenSorteioMensal}
        />
        <GanhadoresSorteioFinal
          open={openSorteioFinal}
          onClick={handleOpenSorteioFinal}
        />
      </div>
    </section>
  );
};
