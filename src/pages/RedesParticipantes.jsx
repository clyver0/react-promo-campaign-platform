import { useEffect, useState } from "react";
import { FaChevronLeft, FaMapMarkerAlt } from "react-icons/fa";
import { FaCaretUp } from "react-icons/fa6";
import { Search } from "../Components/Search";
import { Title } from "../Components/Title";
import { Accordion } from "../Components/Accordion";
import api from "../services/api";
import { Loading } from "../Components/Loading";

const normalize = (v) => String(v ?? "").toLowerCase();
const getUnitId = (unit) =>
  `${unit.cnpj ?? "no-cnpj"}-${unit.cep ?? "no-cep"}-${unit.numero ?? "s-n"}`;

export const RedesParticipantes = () => {
  const [selectedBranch, setSelectedBranch] = useState(null);

  return (
    <section className="main-internas">
      <div className="container mx-auto space-y-12">
        {selectedBranch == null ? (
          <RedesGrid setSelectedBranch={setSelectedBranch} />
        ) : (
          <RedeUnits
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />
        )}
      </div>
    </section>
  );
};

const RedesGrid = ({ setSelectedBranch }) => {
  const [loading, setLoading] = useState(true);
  const [word, setWord] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    api
      .get("/branches")
      .then((response) => {
        setBranches(response.branches || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar dados:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const orderedGrid = [...branches].sort((a, b) =>
      a.branch.localeCompare(b.branch, "pt-BR", { sensitivity: "base" }),
    );
    if (word) {
      const filtered = orderedGrid.filter((e) =>
        normalize(e.branch).includes(word),
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(orderedGrid);
    }
  }, [branches, word]);

  return (
    <main className="main-internas ">
      <Title
        titleImg={"/images/titles/redes-participantes.webp"}
        alt={"Redes-Participantes"}
        className={"!w-72"}
      />

      <Search
        onChange={(e) => setWord(e.target.value.toLowerCase())}
        word={word}
        placeholder="Busque pelo nome da rede"
        isVisible={true}
      />

      {loading ? (
        <Loading />
      ) : filteredData.length === 0 ? (
        <p className="text-center  mx-auto text-white  py-3 font-bold uppercase">
          Nenhum resultado encontrado.
        </p>
      ) : (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 md:gap-6 ">
          {filteredData.map((branch) => (
            <article
              key={branch.id ?? branch.branch}
              onClick={() => setSelectedBranch(structuredClone(branch))}
              className="bg-white/10 redes-participantes-card p-2 flex flex-col items-center justify-center gap-2 cursor-pointer py-6"
            >
              <header className="text-lg font-black font-title uppercase text-pri-500  text-center leading-none min-h-12 line-clamp-2">
                {branch.branch}
              </header>
              <div className="w-4/5 mx-auto aspect-square bg-white rounded-md overflow-hidden">
                <img
                  className="w-full"
                  src={`/images/redes/${branch.branch}.jpg`}
                  alt={branch.branch}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/indisponivel.jpg";
                  }}
                />
              </div>
              <footer className="text-lg font-black font-title uppercase text-sec-700">
                Ver Lojas
              </footer>
            </article>
          ))}
        </section>
      )}
    </main>
  );
};

const RedeUnits = ({ selectedBranch, setSelectedBranch }) => {
  const [open, setOpen] = useState(null);
  const [word, setWord] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (!selectedBranch || !Array.isArray(selectedBranch.units)) {
      setFilteredData([]);
      return;
    }

    const orderedUnits = [...selectedBranch.units].sort((a, b) =>
      (a.bairro ?? "").localeCompare(b.bairro ?? "", "pt-BR", {
        sensitivity: "base",
      }),
    );

    if (word) {
      const filtered = orderedUnits.filter(
        (e) =>
          normalize(e.endereco).includes(word) ||
          normalize(e.bairro).includes(word) ||
          normalize(e.cidade).includes(word) ||
          normalize(e.cep).includes(word) ||
          normalize(e.cnpj).includes(word),
      );

      setFilteredData(filtered);
    } else {
      setFilteredData(orderedUnits);
    }
  }, [selectedBranch, word]);

  return (
    <div className="w-full   gap-8  ">
      <header className=" relative flex items-center flex-col gap-8 justify-center w-full">
        <div
          onClick={() => setSelectedBranch(null)}
          className="absolute left-0 top-4 text-lg text-pri-700 font-black font-title uppercase flex gap-2 items-center justify-center cursor-pointer"
        >
          <FaChevronLeft /> Voltar{" "}
        </div>
        <h3 className="text-3xl text-center w-full text-sec-700 font-extrabold font-title uppercase pt-12">
          {selectedBranch.branch}{" "}
        </h3>
        <div className="!w-48 mx-auto aspect-square bg-white rounded-md overflow-hidden redes-participantes-card ">
          <img
            className="w-full"
            src={`/images/redes/${selectedBranch.branch}.jpg`}
            alt={selectedBranch.branch}
            onError={(e) => (e.target.src = "/images/indisponivel.jpg")}
          />
        </div>
      </header>

      <div className="w-full max-w-6xl mx-auto  flex flex-col gap-8 items-center justify-start pt-10">
        <Search
          onChange={(e) => setWord(e.target.value.toLowerCase())}
          word={word}
          placeholder="Busque pelo CNPJ, endereço, bairro ou CEP da loja"
          isVisible={true}
        />
        <h2 className="text-3xl text-sec-700 font-extrabold font-title uppercase">
          Unidades
        </h2>
        <div className="flex flex-col gap-6 w-full min-h-auto   ">
          {filteredData.length === 0 ? (
            <p className="text-center  mx-auto text-pri-500  py-3 font-bold ">
              Nenhum resultado encontrado.
            </p>
          ) : (
            filteredData.map((unit) => {
              const unitId = getUnitId(unit);

              return (
                <Accordion
                  key={unitId}
                  titleButton={`unidade ${unit.bairro}`}
                  open={open === unitId} // ✅ Agora abre só o clicado
                  onClick={() => setOpen(open === unitId ? null : unitId)}
                  headerClass="redes-participantes-premios-header !text-pri-500 "
                  className="meus-premios-accordion"
                >
                  <div
                    className={`bg-white rounded-b-md flex-col justify-center itens-start gap-2 text-left text-pri-500 text-lg p-4  `}
                  >
                    <span>
                      {`${unit.endereco}, ${unit.numero} - CEP ${unit.cep}`}{" "}
                    </span>
                    <span className="uppercase font-extrabold">{` -  ${unit.cidade} / ${unit.uf}`}</span>
                    <a
                      className="text-sec-700 font-extrabold uppercase flex items-center gap-2 w-fit py-2 "
                      href={`https://www.google.com/maps/search/?api=1&query=${unit.endereco} ${unit.numero} ${unit.cidade}`}
                      target="_blank"
                    >
                      Ver Localização
                    </a>
                  </div>
                </Accordion>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
