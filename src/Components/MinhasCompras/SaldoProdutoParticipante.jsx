import React, { useState, useEffect } from "react";
import { BiSolidShoppingBag } from "react-icons/bi";

export const SaldoProdutoParticipante = ({ produtoParticipanteSaldo, chancesSaldo }) => {
  const [produtoInfo, setProdutoInfo] = useState({
    icons: ["empty", "empty"],
    text: "",
  });

  useEffect(() => {
    if (produtoParticipanteSaldo % 2 === 0) {
      // Vazio
      setProdutoInfo({
        icons: ["empty", "empty"],
        text: "2 produtos",
      });
    } else {
      // Cheio + vazio
      setProdutoInfo({
        icons: ["full", "empty"],
        text: "1 produto",
      });
    }
  }, [produtoParticipanteSaldo]);

  const comprados = produtoParticipanteSaldo % 2;

  return (
    <div className="saldo-produto">
      <div className="text-pri-text flex-1 flex flex-col gap-4 px-4 py-6 md:p-8">
        <div className="w-full flex flex-col gap-1">
          <p className="font-title text-lg md:text-xl text-pri-text">
            Ganhe{" "}
            <span className="saldo-details-text">
              4 números da sorte e 4 chances
            </span>{" "}
            a cada{" "}
            <span className="saldo-details-text">2 produtos participantes</span>{" "}
            acumulados.
          </p>
          <p className="font-paragraph text-sm md:text-base text-pri-text">
            Válido após acumular ao menos R$100,00
          </p>
        </div>

        <div className="flex justify-center md:justify-start items-center gap-4">
          {produtoInfo.icons.map((state, index) => (
            <BiSolidShoppingBag
              key={index}
              className={`w-16 h-16 transition-all duration-300 text-sec-highlight ${
                state === "full" ? "opacity-100" : "opacity-30"
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 text-lg md:text-xl font-extrabold">
          <p className="text-pri-text">
            Comprado{" "}
            <span className="text-sec-highlight text-2xl">
              {comprados} {comprados === 1 ? "produto" : "produtos"}
            </span>
          </p>

          <p className="text-pri-text">
            {produtoInfo.text === "1 produto" ? "Falta" : "Faltam"}{" "}
            <span className="text-alt-blue text-2xl">{produtoInfo.text}</span>
          </p>
        </div>
      </div>

      <div className="saldo-bg-sec">
        <p className="text-center text-lg font-title text-pri-text leading-tight">
          COMPLETE
          <span className="block text-sec-highlight">R$100,00 EM COMPRAS</span>
          PARA LIBERAR:
        </p>
        <div className="grid grid-cols-2 gap-4 text-center w-full">
          <div className="flex flex-col gap-2 items-center justify-between">
            <p className="text-lg font-title text-pri-text">Nºs da sorte</p>
            <p className="text-sec-highlight text-3xl font-extrabold">
              {chancesSaldo}
            </p>
          </div>
          <div className="flex flex-col gap-2 items-center justify-between">
            <p className="text-lg font-title text-pri-text">Chances</p>
            <p className="text-sec-highlight text-3xl font-extrabold">
              {chancesSaldo}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
