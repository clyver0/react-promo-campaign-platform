import { createContext, useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";

export const AppContext = createContext();

export const activeLinks = [
  "/game/",
  "/cadastrar-compra/",
  "/minhas-metas/",
  "/minhas-compras/",
  "/meus-premios/",
  "/login/",
  "/cadastrar/",
  "/precadastro/",
  "/recuperar-senha/",
];

export function AppProvider({ children }) {
  const [bgPrimaryTop, setBgPrimaryTop] = useState(false);
  const [bgPrimaryBottom, setBgPrimaryBottom] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const isActive = activeLinks.includes(location.pathname);

    setBgPrimaryTop(isActive);
    setBgPrimaryTop(isActive);
  }, [location.pathname, activeLinks]);

  return (
    <AppContext.Provider
      value={{
        bgPrimaryBottom,
        setBgPrimaryBottom,
        bgPrimaryTop,
        setBgPrimaryTop,
        isHeroInView,
        setIsHeroInView,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
