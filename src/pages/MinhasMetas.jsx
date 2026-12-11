import { useQuery } from "@tanstack/react-query";
import api from "../services/api.js";
import { Title } from "../Components/Title.jsx";
import { Menu } from "../Components/MinhasCompras/Menu.jsx";
import { Saldo } from "../Components/MinhasCompras/Saldo.jsx";
import { Button } from "../Components/Button.jsx";
import { SaldoProdutoParticipante } from "../Components/MinhasCompras/SaldoProdutoParticipante.jsx";
import { SaldoProdutoImpulsionador } from "../Components/MinhasCompras/SaldoProdutoImpulsionador.jsx";
import { TitleMeta } from "../Components/MinhasCompras/TitleMeta.jsx";
import { Loading } from "../Components/Loading.jsx";



export const MinhasMetas = () => {
  const { data = {}, isLoading } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const response = await api.get("/coupon");
      return response;
    },
  });

  const saldo = data?.saldo ?? {};
  const produtosParticipantesSaldo = saldo.produto_participante_saldo ?? 0;
  const produtosImpusionadoresSaldo = saldo.produto_impulsionador_saldo ?? 0;


  const chancesResgatarProdutosParticipantes =
    Math.floor(produtosParticipantesSaldo / 2) * 4;

  const chancesResgatarProdutosImpulsionadores = produtosImpusionadoresSaldo
    ? parseInt(produtosImpusionadoresSaldo) * 8
    : 0;
  const chancesResgatarComprasAcumuladas = 1;
  const totalChancesResgatar =
    chancesResgatarProdutosImpulsionadores +
    chancesResgatarProdutosParticipantes +

    1;

  return (
    <>
      <section className="main-internas">
        <Title titleImg={"/images/titles/minhas-metas.webp"} alt={'Minhas Metas'} className="title-minhas-metas" />

        <div className="w-full max-w-6xl  flex flex-col gap-4 justify-center items-center text-center md:text-left ">
          {isLoading ? (
           <Loading classNameIcon="!text-sec-highlight"/>
          ) : (
            <div className="flex flex-col gap-12 w-full items-center justify-center">
              <div className="relative bg-cont-bg-pri backdrop-blur-lg rounded-lg shadow-cont-mix-pri before:bg-stroke-before w-full md:w-fit font-extrabold text-pri-text flex flex-col items-center">
                <p className="w-full px-4 py-6 md:px-8 md:py-4 text-center text-lg border-b-3 border-acc-700">
                  Faltam{" "}
                  <span className="text-alt-blue text-2xl">
                    R${Math.max(0, 100 - (saldo.saldo ?? 0)).toFixed(2)}
                  </span>{" "}
                  para você liberar
                </p>
                <p className="w-full px-4 py-6 md:px-8 md:py-4 text-sec-highlight flex items-center gap-4 md:gap-8 justify-center">
                  <span className="text-5xl leading-none">
                    {totalChancesResgatar}
                  </span>
                  <span className="text-lg text-left md:text-center">
                    chances e números da sorte
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-12 w-full">
                <div className="flex flex-col gap-6 w-full items-center md:items-start">
                  <TitleMeta title={"Valor da Compra"} />

                  <Saldo dividendo={100} saldo={saldo.saldo} />

                  <Button
                    link="/redes-participantes/"
                    color="secondary"
                    fill="outline"
                    icon={true}
                    linkClass="md:justify-start"
                    className="max-w-[356px]"
                  >
                    Ver Redes Participantes
                  </Button>
                </div>

                <div className="flex flex-col gap-6 w-full items-center md:items-start">
                  <TitleMeta title={"Produtos Participantes"} />
                  <SaldoProdutoParticipante
                    produtoParticipanteSaldo={produtosParticipantesSaldo}
                    chancesSaldo={chancesResgatarProdutosParticipantes}
                  />
                  <Button
                    link="/produtos-participantes/"
                    color="secondary"
                    fill="outline"
                    icon={true}
                    linkClass="md:justify-start"
                    className="max-w-[356px]"
                  >
                    Ver Produtos Participantes
                  </Button>
                </div>

                <div className="flex flex-col gap-6 w-full items-center md:items-start">
                  <TitleMeta title={"Produtos Aceleradores"} />
                  <SaldoProdutoImpulsionador
                    chancesSaldoImpulsionador={
                      chancesResgatarProdutosImpulsionadores
                    }
                  />
                  <Button
                    link="/produtos-participantes/?impulsionador=true"
                    color="secondary"
                    fill="outline"
                    icon={true}
                    linkClass="md:justify-start"
                    className="max-w-[356px]"
                  >
                    Ver Produtos Aceleradores
                  </Button>
                </div>
              </div>

              <p className="text-pri-text max-w-3xl text-center text-sm md:text-base">
                *Apenas{" "}
                <b className="font-title text-base md:text-lg">
                  pedidos maiores que R$10,00
                </b>{" "}
                serão considerados para promoção. Sua nota pode demorar até{" "}
                <b className="font-title text-base md:text-lg">72h</b> para ser
                efetivada após a realização da compra.
              </p>
            </div>
          )}

        </div>
      </section>
    </>
  );
};
