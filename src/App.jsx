import { useEffect, useState } from "react";
import { Outlet, useLocation, matchPath } from "react-router-dom";
import { CookieModal } from "./Components/CookieModal.jsx";
import { Footer } from "./Components/Footer.jsx";
import { Header } from "./Components/Header/Header.jsx";
import { ScrollToTop } from "./Components/ScrollToTop.jsx";
import { titlePages } from "./data/titlePages.js";
import { BannerIndustria } from "./Components/BannerIndustriaSwiper.jsx";
import { BtnCsat } from "./Components/BtnCsat.jsx";
import { Construct } from "./Components/Construct/Construct.jsx";
import { AppProvider } from "./data/AppContext.jsx";
import { routeLinks } from "./Routes.jsx";
import api from "./services/api.js";
import { Loading } from "./Components/Loading.jsx";
import { GameProvider } from "./contexts/GameContext.jsx";
import { activeLinks } from "./data/AppContext.jsx";

function App() {
  const internalRoutes = routeLinks.filter(
    (route) => route.path !== "/" && !route.home,
  );
  const hostname = window.location.hostname;
  const location = useLocation();
  // Páginas com listas enormes: o fundo "cover" esticaria a imagem pela página inteira (fica pixelado); ver .bg-pagina-longa
  const paginaLonga = /^\/(produtos|redes)-participantes/.test(location.pathname);
  const token = localStorage.getItem("token");
  // const token = true;
  const pwdToken = "4102705";
  const [campaignReady, setCampaignReady] = useState(false);
  const [data, setData] = useState([]);
  const isLocal = hostname.includes("localhost");
  const isHml = hostname.includes("rcmkt");
  const isPrd = !isLocal && !isHml;


  const isInternalPage = internalRoutes.some((route) =>
    matchPath(route.path, location.pathname),
  );

  const isPrimaryPage = [...activeLinks].some(
    (path) => location.pathname.startsWith(path),
  );

  useEffect(() => {
    api
      .get("/campaign")
      .then((data) => {
        setData(data);
        setCampaignReady(true);
      })
      .catch(() => setCampaignReady(true));
  }, []);

  const dtInicioCampanha = data.data_inicio_campanha
    ? new Date(data.data_inicio_campanha.replaceAll("-", "/") + " 00:00:00")
    : null;

  const dtFimCampanha = data.data_fim_campanha
    ? new Date(data.data_fim_campanha.replaceAll("-", "/") + " 23:59:59")
    : null;

  const dateDay = dtInicioCampanha ? dtInicioCampanha.getDate() : null;
  const dateMonth = dtInicioCampanha ? dtInicioCampanha.getMonth() : null;
  const dateYear = dtInicioCampanha ? dtInicioCampanha.getFullYear() : null;
  const currentDate = new Date();

  // const gameStart = "2026-10-01";
  // const gameEnd = "2026-11-01";

  // // const gameStartDate = new Date(gameStart);
  // const gameEndDate = new Date(gameEnd)
  // const gameDataLiberada = gameEndDate >= currentDate;
  // // const gameDataLiberada = true

  useEffect(() => {
    const storedPwd = localStorage.getItem("pwd");
    if (storedPwd !== pwdToken) {
      if (!isPrd) {
        localStorage.setItem("pwd", pwdToken);
        window.location.reload();
        return;
      }

      const urlParams = new URLSearchParams(window.location.search);
      const pwdParam = urlParams.get("pwd");
      if (pwdParam) {
        localStorage.setItem("pwd", pwdParam);
        if (pwdParam === pwdToken) {
          window.location.reload();
        }
      }
    }
  }, []);

  useEffect(() => {
    const currentPage = titlePages.find(
      (item) => item.path === location.pathname,
    );
    if (currentPage?.title) {
      document.title = currentPage.title;
    }
  }, [location]);

  // useEffect(() => {
  //   if (isInternalPage && !isPrimaryPage) {
  //     document.body.id = "internal-page";
  //   } else {
  //     document.body.removeAttribute("id");
  //   }
  // }, [isInternalPage, isPrimaryPage]);

  if (!campaignReady) {
    return (
      <div className="h-screen w-screen flex justify-center itens-center  ">
        <Loading className={"self-center"} />
      </div>
    );
  } else if (
    localStorage.getItem("pwd") !== pwdToken &&
    currentDate < dtInicioCampanha
  ) {
    return (
      <Construct
        targetDay={dateDay}
        targetMonth={dateMonth}
        targetYear={dateYear}
      />
    );
  }
  return (
    <>
      <AppProvider>
        <GameProvider endDate={dtFimCampanha}>
          <Header />
          <div className="flex flex-col-reverse">
            <Footer />
            <ScrollToTop />
            <CookieModal />

            {isInternalPage ? (
              <>
                {/* {token && <BtnCsat />} */}
                <main
                  className={`min-h-screen   flex flex-col-reverse -space-y-20 `}
                >
                  <div
                    className={`wrapper-internas ${
                      !isPrimaryPage ? " bg-sec shadow-none" : "bg-pri"
                    } ${paginaLonga ? "bg-pagina-longa" : ""}`}
                  >
                    <section
                      className={` section-internas  ${token ? "md:pt-48" : ""}`}
                    >
                      <Outlet />
                    </section>
                  </div>

                  <div />
                </main>
              </>
            ) : (
              <Outlet />
            )}
          </div>
        </GameProvider>
      </AppProvider>
    </>
  );
}

export default App;
