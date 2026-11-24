import { Button } from "../Button";
import { Navigation } from "./Navigation";
import { Burger } from "./Burger";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";
import { FaUser } from "react-icons/fa";
import { useGame } from "../../hooks/useGame";
import { useSiteInfo } from "../../data/siteInfo";

export const HeaderTop = ({
  isMobile,
  isOpen,
  toggleMenu,
  onParticipar,
  token
}) => {
    const { campaignName } = useSiteInfo();
  const { bgPrimaryTop } = useContext(AppContext);
  const { gameFinalizado } = useGame();
  return (
    <div className="bgPrimaryTop header-top ">
      <HashLink to="/#index" className="header-top-logo-hash">
        <img
          className={`${bgPrimaryTop ? "" : "header-top-logo-primary"} header-top-logo`}
          src={
            isMobile
              ? bgPrimaryTop
                ? "/images/base/logos/pri.webp"
                : "/images/base/logos/sec.webp"
              : bgPrimaryTop
                ? "/images/base/logos/pri-md.webp"
                : "/images/base/logos/sec-md.webp"
          }
          alt={campaignName}
        />
      </HashLink>

      <div className="header-top-btn-wrapper">
        {token || !isMobile ? (
          <Button
            className={`header-top-btn  ${token ? "header-top-btn-logged" : ""} header-top-btn-login`}
            onClick={() => onParticipar("cadastrar")}
            color={bgPrimaryTop ? "primary" : "secondary"}
            icon={true}
          >
            {token
              ? !gameFinalizado
                ? isMobile
                  ? "Jogar"
                  : "Jogar Baú Premiado"
                : "Ver Minhas Compras"
              : "Cadastrar"}
          </Button>
        ) : null}

        {!token ? (
          <Button
            className={`header-top-btn header-top-btn-cadastrar`}
            onClick={() => onParticipar("entrar")}
            color={bgPrimaryTop ? "primary" : "secondary"}
            fill="outline"
          >
            <span className="-mb-0.5">Entrar</span>
            <FaUser className="w-3"/>
          </Button>
        ) : null}
        {!isMobile ? (
          <Navigation />
        ) : (
          <Burger isOpen={isOpen} onClick={toggleMenu} />
        )}
      </div>
    </div>
  );
};
