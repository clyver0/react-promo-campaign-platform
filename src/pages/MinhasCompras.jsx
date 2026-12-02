import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import api from "../services/api.js";
import { Cupom } from "../Components/MinhasCompras/Cupom.jsx";
import { Title } from "../Components/Title.jsx";
import { Menu } from "../Components/MinhasCompras/Menu.jsx";
import { Loading } from "../Components/Loading.jsx";
import { FeedbackModal } from "../Components/MinhasCompras/CouponFeedback/FeedbackModal.jsx";

export const MinhasCompras = () => {
  const [open, setOpen] = useState(null);

  const {
    data = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const response = await api.get("/coupon");

      return response;
    },
  });

  const handleAccordionClick = (index) => {
    setOpen((prevOpenAccordion) =>
      prevOpenAccordion === index ? null : index,
    );
  };

  const cupons = data?.cupons ?? [];
  const saldo = data?.saldo ?? {};
  const sorte = data?.sorte ?? [];

  return (
    <section className="main-internas">
      {/* TODO: Substituir placeholder pelo Banner da indústria */}
      <div className="hidden md:flex w-full max-w-7xl h-[206px] items-center justify-center rounded-2xl border-3 border-acc-700 bg-cont-bg-pri backdrop-blur-md shadow-cont-pri">
        <span className="font-title text-lg uppercase text-pri-text/70">
          Banner (placeholder)
        </span>
      </div>

      <Title
        titleImg="/images/titles/minhas-compras.webp"
        alt="Minhas Compras"
      />

      <div className="w-full flex flex-col gap-4 justify-center items-center">
        {isLoading ? (
          <Loading classNameIcon="!text-sec-highlight" />
        ) : error ? (
          <h2 className="text-pri-highlight w-full text-center py-2 px-2 rounded-lg">
            Sua nota pode demorar até <b> 24h </b> para ser efetivada após a
            realização da compra. Não foi possível carregar seus cupons.
          </h2>
        ) : cupons.length > 0 ? (
          <div className="flex flex-col gap-12 w-full max-w-7xl items-center justify-center">
            <Menu
              totalValor={saldo.saldo}
              cupons={cupons.length}
              chances={saldo.chances}
              sorte={sorte}
            />

            <p className="text-pri-highlight max-w-4xl text-center">
              Sua nota pode demorar até <b>24h </b> para ser efetivada após a
              realização da compra.
            </p>

            <section className="flex flex-col gap-8 w-full items-center justify-center max-w-7xl ">
              {cupons.map((cupom, index) => (
                <Cupom
                  key={index}
                  cupom={cupom}
                  open={index === open}
                  onClick={() => handleAccordionClick(index)}
                />
              ))}
            </section>
          </div>
        ) : (
          <div className="flex flex-col gap-4 w-full max-w-7xl items-center justify-center">
            <Menu
              totalValor={data.valor_total_pedidos}
              chances={saldo.chances}
              cupons={cupons.length}
              sorte={sorte}
              // premios={data.premios.length}
            />

            <h2 className="text-pri-highlight w-full text-center py-2 px-2 rounded-lg">
              Você ainda não possui nenhuma compra cadastrada. <br />
            </h2>
          </div>
        )}
      </div>

      <FeedbackModal />
    </section>
  );
};
