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
        <Title titleImg={"/images/titles/minhas-metas.webp"} alt={'Minhas Metas'} />

        <div className="w-full max-w-6xl  flex flex-col gap-4 justify-center items-center text-center md:text-left ">
          {isLoading ? (
           <Loading classNameIcon="!text-sec-highlight"/>
          ) : (
            <div className="flex flex-col gap-12 w-full items-center justify-center ">
              <div className="bg-pri-main/10  font-extrabold text-white   rounded-2xl rounded-br-4xl overflow-hidden">
                <p className="w-full py-2 px-6 ">Faltam  <span className="text-sec-700 text-2xl"> R${100 - (saldo.saldo ?? 0)}</span> para você liberar  </p>
                <p className="bg-white/10 text-sec-700 px-6 py-2 flex items-center gap-2 justify-center"> <span className="text-2xl">{totalChancesResgatar} </span>chances e números da sorte </p>
              </div>

              <div className="flex flex-col gap-12 w-full">
                <div >
                  <TitleMeta title={"Valor da Compra"} />

                  <Saldo
                    dividendo={100}
                    saldo={saldo.saldo}




                  />
                  <Button link="/redes-participantes/" className="!text-white " icon={true} fill="outline">Redes Participantes</Button>
                </div>
                <div className="flex flex-col gap-4  w-full">
                  <TitleMeta title={"Produtos Participantes"} />
                  <SaldoProdutoParticipante
                    produtoParticipanteSaldo={produtosParticipantesSaldo}
                    chancesSaldo={chancesResgatarProdutosParticipantes}
                  />
                  <Button link="/produtos-participantes/" className="!text-white " icon={true} fill="outline">Produtos Participantes</Button>
                </div>
                <div className="flex flex-col gap-4 w-full">
                  <TitleMeta title={"Produtos Impulsionadores"} />
                  <SaldoProdutoImpulsionador
                    chancesSaldoImpulsionador={chancesResgatarProdutosImpulsionadores}
                  />
                  <Button link="/produtos-participantes/?impulsionador=true" className="!text-white " icon={true} fill="outline">Produtos Impulsionadores</Button>
                </div>


              </div>

              <p className="text-white max-w-4xl text-center">*Apenas <b>pedidos maiores que R$10,00</b> serão considerados para promoção. <b> Sua nota pode demorar até 72h para ser efetivada </b> após a realização da compra.</p>



            </div>
          )}

        </div>
      </section>
    </>
  );
};
