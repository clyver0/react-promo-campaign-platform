import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import api from "../../services/api";
import { Accordion } from "../Accordion";
import { Loading } from "../Loading";

export const GanhadoresSorteioMensal = ({ open, onClick }) => {
  const [word, setWord] = useState("");

  const {
    data: winnersMensal = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["winner", "Mensal"],
    queryFn: async () => {
      const winners = await api.get("/winner");

      return winners.filter((ganhador) => ganhador.nome_premio !== "20000");
    },
  });

  const search = word.toLowerCase();

  const filteredData = winnersMensal.filter((ganhador) => {
    const name = ganhador.nome?.toLowerCase() ?? "";
    const document = ganhador.numero_documento?.toLowerCase() ?? "";

    return name.includes(search) || document.includes(search);
  });

  return (
    <Accordion
      titleButton="Bicicleta, SmartTV, Iphone e Playstation"
      onClick={onClick}
      open={open}
      onChange={(e) => setWord(e.target.value)}
      word={word}
      headerClass="ganhadores-header"
      className="ganhadores-accordion container-secondary"
    >
      <div className="flex flex-col gap-4 pt-0 text-base-coloralt ">
        <div id="ganhadores-table" className="ganhadores-table">
          <table className="w-full border-collapse text-center">
            <thead>
              <tr className="ganhadores-table-header">
                <th>
                  <span className="flex h-auto justify-center pb-2 lg:hidden">
                    Data
                    <br />
                    Nome - CPF
                    <br />
                    Loja
                    <br />
                    Número da Sorte
                    <br />
                    Prêmio
                  </span>

                  <span className="hidden pb-2 lg:block">Data</span>
                </th>

                <th>
                  <span className="hidden pb-2 lg:block">Nome</span>
                </th>

                <th>
                  <span className="hidden pb-2 lg:block">CPF</span>
                </th>

                <th>
                  <span className="hidden pb-2 lg:block">Loja</span>
                </th>

                <th>
                  <span className="hidden pb-2 lg:block">Número da Sorte</span>
                </th>
                <th>
                  <span className="hidden pb-2 lg:block">Prêmio</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr className="ganhadores-message">
                  <td colSpan={6}>
                    <Loading classNameIcon="!w-4 !h-4" className="p-2" />
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="ganhadores-message">
                    Não foi possível carregar os ganhadores.
                  </td>
                </tr>
              ) : winnersMensal.length === 0 ? (
                <tr>
                  <td className="ganhadores-message" colSpan={6}>
                    Aguarde a divulgação dos ganhadores.
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr className="h-[35px]">
                  <td colSpan={6} className="ganhadores-message">
                    Nenhum resultado encontrado.
                  </td>
                </tr>
              ) : (
                filteredData.map((ganhador) => {
                  const date = new Date(
                    ganhador.dt_premio?.replaceAll("-", "/"),
                  );

                  const winnerInfo = [ganhador.nome, ganhador.numero_documento]
                    .filter(Boolean)
                    .join(" - ");

                  return (
                    <tr
                      key={ganhador.numero_documento}
                      className="ganhadores-body-rows "
                    >
                      <td>
                        <span className="block lg:hidden">
                          {date.toLocaleDateString("pt-BR")}
                          <br />
                          {winnerInfo}
                          <br />
                          {ganhador.filial}
                          <br />
                          {ganhador.numero_da_sorte}
                          <br />
                          {ganhador.numero_premio}
                        </span>

                        <span className="hidden lg:block">
                          {date.toLocaleDateString("pt-BR")}
                        </span>
                      </td>

                      <td>
                        <span className="hidden lg:block">{ganhador.nome}</span>
                      </td>

                      <td>
                        <span className="hidden lg:block">
                          {ganhador.numero_documento}
                        </span>
                      </td>

                      <td>
                        <span className="hidden lg:block">
                          {ganhador.filial}
                        </span>
                      </td>

                      <td>
                        <span className="hidden lg:block">
                          {ganhador.numero_da_sorte}
                        </span>
                      </td>
                      <td>
                        <span className="hidden lg:block">
                          {ganhador.nome_premio}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Accordion>
  );
};
