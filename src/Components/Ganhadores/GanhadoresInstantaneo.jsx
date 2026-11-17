import { useState } from "react";
import api from "../../../src/services/api";
import { Accordion } from "../../Components/Accordion";
import { useQuery } from "@tanstack/react-query";
import { Loading } from "../Loading";

export const GanhadoresInstantaneo = ({ open, onClick }) => {
  const [word, setWord] = useState("");

  const {
    data: winnersInstant = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["winner-instant"],
    queryFn: async () => {
      return await api.get("/winner-instant");
    },
  });

  const search = word.toLowerCase();

  const filteredData = winnersInstant.filter(
    (ganhador) =>
      ganhador.nome.toLowerCase().includes(search) ||
      ganhador.numero_documento.toLowerCase().includes(search),
  );

  return (
    <Accordion
      titleButton="Vale-Compras R$200"
      onClick={onClick}
      open={open}
      info={winnersInstant}
      isVisible={true}
      onChange={(e) => setWord(e.target.value.toLowerCase())}
      word={word}
      placeholder="Pesquise pelo nome ou CPF do ganhador"
      headerClass="ganhadores-header"
      className="ganhadores-accordion container-secondary"
    >
      <div className="flex flex-col  pt-0 text-base-coloralt gap-4 ">
        <div id="ganhadores-table" className="  ganhadores-table ">
          <table className="w-full text-center  border-collapse">
            <thead>
              <tr className=" ganhadores-table-header ">
                <th>
                  <span className="flex h-auto justify-center lg:hidden pb-2 pt-2 ">
                    Data
                    <br />
                    Nome
                    <br />
                    CPF
                    {/* <br />
                    Prêmio */}
                    <br />
                    Loja
                  </span>
                  <span className="hidden lg:block  pb-2">Data</span>
                </th>
                <th>
                  <span className="hidden lg:block  pb-2">CPF</span>
                </th>
                  <th>
                  <span className="hidden lg:block  pb-2">Nome</span>
                </th>
                <th>
                  <span className="hidden lg:block  pb-2">Prêmio</span>
                </th>
                <th>
                  <span className="hidden lg:block  pb-2">Loja</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr className="ganhadores-message">
                  <td colSpan={4}>
                    <Loading classNameIcon="!w-4 !h-4" className=" p-2" />
                  </td>
                </tr>
              ) : winnersInstant.length === 0 ? (
                <tr className=" ">
                  <td colSpan={4} className="ganhadores-message ">
                    Aguarde a divulgação dos ganhadores.
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr className="h-[35px]">
                  <td colSpan={4} className=" ganhadores-message ">
                    Nenhum resultado encontrado.
                  </td>
                </tr>
              ) : (
                filteredData.map((ganhador, index) => {
                  const date = new Date(
                    ganhador.dt_saida_premio.replaceAll("-", "/"),
                  );
                  return (
                    <tr key={index} className="ganhadores-body-rows">
                      <td>
                        <span className="block lg:hidden">
                          {date.toLocaleDateString("pt-br")}
                          <br />
                          {ganhador.nome}
                          <br/>
                          {ganhador.numero_documento}
                          {/*               
                          <br />
                              {ganhador.desc_premio} */}
                          <br />
                          {ganhador.cnpj_loja}
                        </span>
                        <span className="hidden lg:block">
                          {date.toLocaleDateString("pt-br")}
                        </span>
                      </td>
                      <td>
                        <span className="hidden lg:block">
                          {ganhador.numero_documento}
                        </span>
                      </td>
                       <td>
                        <span className="hidden lg:block">
                          {ganhador.nome}
                        </span>
                      </td>
                      <td>
                        <span className="hidden lg:block">
                          {ganhador.desc_premio}
                        </span>
                      </td>
                      <td>
                        <span className="hidden lg:block">
                          {ganhador.nome_fantasia}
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
