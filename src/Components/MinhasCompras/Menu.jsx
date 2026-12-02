import Swal from "sweetalert2";
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";
import { color } from "motion";
import Container from "../Container";
import { useGame } from "../../hooks/useGame";

export const Menu = ({ totalValor, chances, cupons, sorte, gameLiberado }) => {
  const { gameFinalizado } = useGame();
  let navigate = useNavigate();
  function openNumerosSorte() {
    Swal.fire({
      title:
        sorte.length > 0
          ? `VOCÊ POSSUI ${sorte.length} NÚMERO${
              sorte.length > 1 ? "S" : ""
            } DA SORTE`
          : `VOCÊ NÃO POSSUI NÚMEROS DA SORTE`,
      text: sorte
        .map((num) => {
          const strNum = num.toString().padStart(9, "0");
          return `${strNum.slice(-8, -5)}-${strNum.slice(-5)}`;
        })
        .join(" / "),
      showConfirmButton: true,
    });
  }

  function openPremios() {
    const hasPremios = premios.length > 0;

    console.log("OpenPremios:" + premios.map((item) => item.desc_premio));

    const tabelaHTML = hasPremios
      ? `
      <table class="mx-auto  rounded-2xl border-4 border-sec-700  overflow-hidden mt-6" style="width:90%; border-collapse: collapse; text-align: left; ">
        <thead  >
          <tr class="text-center text-pri-500 bg-sec-main w-full  ">
            <th  style=" padding: 8px;">Prêmio</th>
            <th style=" padding: 8px;">Código promocional</th>
          </tr>
        </thead>
        <tbody>
          ${premios
            .map(
              (item) => `
              <tr class="text-center divide-x-2 divide-gray-200 border-b-gray-200 border-2  ">
                <td style="padding: 8px;">R$ ${item.desc_premio}, 00</td>
                <td style="padding: 8px;">${item.vale_compras}</td>
              </tr>
            `,
            )
            .join("")}
        </tbody>
      </table>
    `
      : "";

    Swal.fire({
      title: hasPremios
        ? `VOCÊ POSSUI ${premios.length} PRÊMIO${premios.length > 1 ? "S" : ""}`
        : `VOCÊ NÃO POSSUI PRÊMIO`,
      html: tabelaHTML,
      showConfirmButton: true,
      confirmButtonText: "OK",
    });
  }

  const itens = [
    {
      value: cupons ?? 0,
      title: "Compras Cadastradas",
      button: {
        text: "Cadastrar Compra",
        color: "primary",
        fill: "outline",
        icon: true,
        function: () => navigate("/cadastrar-compra/"),
      },
    },
    {
      value: Number(
        totalValor ? String(totalValor).replace(",", ".") : 0,
      ).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
      title: "Total em Compras",
      button: {
        text: "Ver Minhas Metas",
        color: "primary",
        fill: "outline",
        icon: true,
        function: () => navigate("/minhas-metas/"),
      },
    },
    {
      value: sorte?.length ?? 0,
      title: "Números da Sorte",
      button: {
        text: "Ver Meus Números",
        color: "primary",
        fill: "outline",
        icon: true,
        function: openNumerosSorte,
      },
    },
    {
      value: chances ?? 0,
      title: "Chances no Baú Premiado",
      button: !gameFinalizado
        ? {
            text: "Jogar Agora",
            color: "primary",
            fill: "solid",
            icon: true,
            function: () => navigate("/game/"),
          }
        : false,
    },
  ];
  return (
    <Container className="flex w-full flex-col gap-6 max-w-7xl! px-4 py-6 md:p-8">
      <div className="flex flex-col md:flex-row gap-8 items-stretch justify-between w-full animate-fade-up animate-ease-linear">
        {itens.map((i, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col items-center justify-between gap-4 w-full min-w-0"
          >
            <div className="flex flex-col items-center gap-3 w-full">
              <p className="text-4xl md:text-5xl text-pri-highlight font-title font-extrabold leading-none text-center uppercase">
                {i.value}
              </p>
              <h3 className="text-lg md:text-xl text-pri-text font-title font-extrabold uppercase text-center leading-tight">
                {i.title}
              </h3>
            </div>

            {i.button && (
              <Button
                onClick={i.button.function}
                className="w-full max-w-[356px] text-base mt-auto"
                color={i.button.color}
                fill={i.button.fill}
                icon={i.button.icon}
              >
                {i.button.text}
              </Button>
            )}
          </div>
        ))}
      </div>
    </Container>
  );
};
