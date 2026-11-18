import { useState } from "react";
import { useNavigate } from "react-router";
import { HeaderTop } from "./HeaderTop";
import { Navigation } from "./Navigation";
import { useIsMobile } from "../../data/useIsMobile";
import { NavigationLogged } from "./NavigationLogged";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";
import { useGame } from "../../hooks/useGame";

export const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { isMobile } = useIsMobile(768);
  const { gameIniciado, gameFinalizado } = useGame();
  // const token = localStorage.getItem("token");
  const token = true;

  const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);

  // const handleParticipar = (origin) => {
  //   navigate(token ? gameLiberado ? "/minhas-compras/" : "/game/" : `/login/?origin=${origin}`);
  // };

  const handleParticipar = (origin) => {
    if (!token) {
      navigate(`/login/?origin=${origin}`);
      return;
    }

    if (!gameFinalizado) {
      navigate("/game/");
      return;
    }

    navigate("/minhas-compras/");
  };

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav className="header-nav ">
      <main
        className={`header-main  ${bgPrimaryTop ? "bg-cont-bg-pri shadow-cont-pri" : "bg-cont-bg-sec shadow-cont-sec "
          }  transition-all ${token
            ? isOpen
              ? "rounded-b-xl md:rounded-b-xl   "
              : "rounded-b-xl md:rounded-b-xl"
            : isOpen
              ? "rounded-b-xl md:rounded-b-xl"
              : "rounded-b-xl md:rounded-b-xl"
          }`}
      >
        <HeaderTop
          isMobile={isMobile}
          isOpen={isOpen}
          onParticipar={handleParticipar}
          toggleMenu={toggleMenu}
          token={token}
        />

        {isMobile && (
          <div
            className={`
      overflow-hidden transition-all duration-300
      ${isOpen
                ? "max-h-64 opacity-100 translate-y-0 pointer-events-auto"
                : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
              }
    `}
          >
            <Navigation
              onClick={() => setIsOpen(false)}
              onToggle={() => setIsOpen(false)}
            />
          </div>
        )}
      </main>
      {token && (
        <NavigationLogged
          onClick={() => setIsOpen(false)}
          isOpen={isMobile ? isOpen : true}
        />
      )}
    </nav>
  );
};
