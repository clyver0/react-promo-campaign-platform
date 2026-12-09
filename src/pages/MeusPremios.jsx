import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import { Navigate } from "react-router-dom";
import api from "../services/api.js";
import { Title } from "../Components/Title.jsx";
import { Loading } from "../Components/Loading.jsx";
import { Button } from "../Components/Button.jsx";
import Container from "../Components/Container.jsx";
import { PremiosCarrossel } from "../Components/MeusPremios/PremiosCarrossel.jsx";
import { useGame } from "../hooks/useGame.js";
import { Animation } from "../data/Animation";

// Figma 2027: dois estados — com prêmios (26020:11360 / 20119:11428) e sem prêmios (24037:5056 / 24059:18936).
// Dados: GET /award (back: readAwardModel) → [{ desc_premio, nome }], juntando prêmios instantâneos
// (desc_premio = valor em reais) e do sorteio (desc_premio = id de premio_categoria).

const LINK_HUB4PAY = "https://card.linkpremiocard.com/login"; // carteira digital usada em 2026

// "Você ainda pode ganhar": vale-compras do baú (Figma desktop-sem); o back não tem rota para isso.
// Sem R$400: o Figma tem, mas o baú não vai ter esse valor (Andrey, 09/12/2026).
const PODE_GANHAR = [100, 300, 500].map((v) => ({ topo: "vale-compras", valor: `R$${v}` }));

// premio_categoria (banco da campanha)
const CATEGORIAS = { 1: "Casa", 2: "Carro", 3: "Motocicleta", 4: "Smartphone", 5: "Videogame", 6: "TV" };

function cardDoPremio({ desc_premio }) {
  const d = String(desc_premio ?? "").trim();
  const n = Number(d);
  if (Number.isFinite(n) && n >= 100) return { topo: "vale-compras", valor: `R$${n}` };
  if (CATEGORIAS[n]) return { topo: "sorteio", valor: CATEGORIAS[n], valorPequeno: true };
  return { topo: "prêmio", valor: d || "—", valorPequeno: true };
}

// Cascata: título (0, no próprio Title) → contagem/aviso (0,2) → caixas (0,4) → bloco final (0,6).

export const MeusPremios = () => {
  const { gameFinalizado } = useGame();
  const logado = Boolean(localStorage.getItem("token"));
  // Token vencido: 401 → /login/ (api.js)
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["awards"],
    queryFn: () => api.get("/award"),
    refetchOnWindowFocus: false,
    enabled: logado,
  });

  // Página só de quem está logado: sem token vai direto ao login (o /award demora alguns segundos para dar 401)
  if (!logado) return <Navigate to="/login/" replace />;

  const ganhos = Array.isArray(data) ? data.map(cardDoPremio) : [];
  const qtd = ganhos.length;
  const carregado = Array.isArray(data);

  return (
    <main className="main-internas meus-premios-page">
      <Title titleImg="/images/titles/meus-premios.webp" alt="Meus Prêmios" className="title-meus-premios" />

      {isLoading && <Loading />}

      {isError && (
        <motion.p className="meus-premios-erro" role="alert" {...Animation(0.2)}>
          Não foi possível carregar seus prêmios.{" "}
          <button type="button" onClick={() => refetch()}>
            Tentar novamente
          </button>
        </motion.p>
      )}

      {carregado && (
        <div className={`meus-premios-conteudo ${qtd ? "meus-premios-com" : "meus-premios-sem"}`}>
          {qtd > 0 ? (
            <motion.p className="meus-premios-contagem" {...Animation(0.2)}>
              Você tem <span>{qtd}</span> {qtd === 1 ? "prêmio!" : "prêmios!"}
            </motion.p>
          ) : (
            <motion.p className="meus-premios-vazio" {...Animation(0.2)}>
              Parece que você ainda não tem prêmios... <br className="md:hidden" />:(
            </motion.p>
          )}

          <div className="meus-premios-blocos">
            {qtd > 0 && (
              <div className="meus-premios-ganhos">
                <motion.div className="meus-premios-caixa-wrap" {...Animation(0.4)}>
                  <Container animate={false} className="meus-premios-caixa meus-premios-caixa-larga">
                    <h2 className="meus-premios-caixa-titulo">Você já ganhou:</h2>
                    <PremiosCarrossel premios={ganhos} rotulo="Prêmios que você já ganhou" />
                  </Container>
                </motion.div>
                <motion.div className="meus-premios-resgate" {...Animation(0.5)}>
                  <p>Resgate seus prêmios através da Hub4Pay!</p>
                  <Button icon link={LINK_HUB4PAY} target="_blank" className="meus-premios-botao">
                    Resgatar prêmios
                  </Button>
                </motion.div>
              </div>
            )}

            {!gameFinalizado && (
              <>
                <motion.div className="meus-premios-caixa-wrap" {...Animation(qtd ? 0.6 : 0.4)}>
                  <Container animate={false} className="meus-premios-caixa">
                    <h2 className="meus-premios-caixa-titulo">Você ainda pode ganhar</h2>
                    <PremiosCarrossel premios={PODE_GANHAR} rotulo="Prêmios que você ainda pode ganhar" />
                  </Container>
                </motion.div>

                <motion.div className="meus-premios-chamada" {...Animation(qtd ? 0.7 : 0.6)}>
                  <p>
                    <strong>Jogue para concorrer a diversos prêmios</strong> ou{" "}
                    <strong>faça mais compras e aumente suas chances!</strong>
                  </p>
                  <div className="meus-premios-botoes">
                    <Button icon link="/game/" className="meus-premios-botao">
                      Jogar baú premiado
                    </Button>
                    <Button icon fill="outline" link="/produtos-participantes/" className="meus-premios-botao">
                      Ver produtos participantes
                    </Button>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
