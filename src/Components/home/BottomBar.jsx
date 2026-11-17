import { Button } from "../Button";
import { BtnCsat } from "../BtnCsat";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";
import { useIsMobile } from "../../data/useIsMobile";
import { useGame } from "../../hooks/useGame";


export const BottomBar = () => {
  // const token = true;
  const { gameFinalizado } = useGame();
  const { isMobile } = useIsMobile(768);

  const { bgPrimaryBottom, setBgPrimaryBottom } = useContext(AppContext);
  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);

  const token = localStorage.getItem("token");

  if (isMobile)
    return (
      <div className={`bottom-bar`}>
        <div
          className={`bottom-bar-wrapper ${bgPrimaryBottom ? "bottom-bar-wrapper-primary" : "bottom-bar-wrapper-secondary"}`}
        >
          <Button
            icon={true}
            color={bgPrimaryBottom ? "secondary" : "primary"}
            className="bottom-bar-btn"
            fill="solid"
            link={
              token ? (!gameFinalizado ? "/game/" : "/minhas-compras/") : "/login/"
            }
            target="_self"
          >
            {token ? (!gameFinalizado ? "JOGAR" : "Minhas Compras") : "CADASTRAR"}
          </Button>
        </div>
      </div>
    );
};
