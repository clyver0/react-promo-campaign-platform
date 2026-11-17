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
      value: cupons,
      title: "Compras Participantes",
      // textValue: "text-pri-500",
      // classNameLabel: " text-pri-200",

      button: {
        text: "Ver Lojas Participantes",
        color: "primary",
        fill: "outline",
        icon: false,
        classNameMD: "text-sm",

        // className:
        //   "text-card-chances-button-text bg-card-chances-button border-card-chances-button-text",
        // classNameMD:
        //   "text-card-chances-button-text bg-card-chances-button border-card-chances-button-text",
        function: () => navigate("/lojas-participantes/"),
      },
    },
    {
      value: Number(
        totalValor ? totalValor : "0".replace(",", "."),
      ).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),

      title: "Total em Compras",

      // textValue: "text-pri-500",
      // classNameLabel: " text-pri-200",
      button: false,
    },
    {
      value: sorte.length,
      title: "Números da Sorte",
      // classNameLabel: " text-pri-100",
      button: {
        text: "Ver Números da Sorte",
        color: "primary",
        fill: "transparent",
        icon: false,
        function: openNumerosSorte,
      },
    },

    {
      value: chances,
      title: "Chances na Caixinha Surpresa",
      // textValue: "text-pri-500",
      // classNameLabel: "text-pri-200",
      button: !gameFinalizado
        ? {
            text: "Jogar Caixinha",
            color: "primary",
            icon: true,

            // className:
            //   "text-card-chances-button-text bg-card-chances-button border-card-chances-button-text",
            // classNameMD:
            //   "text-card-chances-button-text bg-card-chances-button border-card-chances-button-text",
            function: () => navigate("/game/"),
          }
        : false,
    },
  ];
  return (
    <Container className="flex w-full flex-col gap-4 max-w-7xl!    bg-fixed bg-cover bg-no-repeat  ">
      <div className="flex flex-col md:flex-row gap-4 items-start justify-start w-full animate-fade-up animate-ease-linear px-2 md:px-4 flex-wrap">
        {itens.map((i, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col  w-full justify-self-start relative"
          >
            <div className="  flex flex-col w-full h-full items-center gap-4 container-sm  ">
              <div
                className={`flex items-center md:justify-center relative w-full h-full meus-cupons-menu-value   ${i.button ? "justify-between" : "justify-center"}`}
              >
                <div
                  className={`flex flex-col text-sm text-center  justify-center items-center container   w-full md:gap-0  ${
                    i.button ? "gap-2" : "gap-4"
                  }`}
                >
                  <p
                    className={`text-3xl min-w-fit w-full md:text-4xl    ${i.textValue}  text-pri-highlight font-title px-8 md:p-0 `}
                  >
                    {i.value}
                    {/* R$1005,92 */}
                  </p>
                  <div
                    className={`flex justify-center min-w-min meus-cupons-menu-label ${i.classNameLabel}
                    } w-full  items-center px-8 md:px-0 md:p-2`}
                  >
                    <h3
                      className={` text-pri-text text-center  leading-none px-6  font-bold flex justify-center items-center md:text-base ${
                        i.button ? "text-xs" : "text-sm"
                      } `}
                    >
                      {i.title}
                    </h3>
                  </div>
                </div>
              </div>
              {i.button && (
                <Button
                  onClick={i.button.function}
                  className={`${i.button.classNameMD} text-base  max-w-full`}
                  color={i.button.color}
                  fill={i.button.fill}
                  icon={i.button.icon}
                >
                  {" "}
                  {i.button.text}
                </Button>
              )}
            </div>
          </div>
        ))}
        {/* <h2 className="text-pri-highlight w-full text-center  px-2 rounded-lg  ">
          *Apenas <b>compras maiores que R$50,00</b> serão considerados para promoção. <br />

        </h2> */}
      </div>
    </Container>
  );
};
