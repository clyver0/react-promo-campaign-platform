import { LazyMotion, domAnimation, m } from "framer-motion";
import { IoIosArrowDropdown } from "react-icons/io";

const getStatusInfo = (status) => {
  const normalized = String(status ?? "")
    .trim()
    .toUpperCase();

  if (["A", "APROVADO", "S", "1"].includes(normalized)) {
    return { label: "Aprovado", className: "text-green-300" };
  }
  if (
    ["P", "E", "PENDENTE", "EM APROVACAO", "EM APROVAÇÃO", "0"].includes(
      normalized,
    )
  ) {
    return { label: "Em aprovação", className: "text-yellow-200" };
  }
  if (["R", "C", "REPROVADO", "CANCELADO", "N", "2"].includes(normalized)) {
    return { label: "Reprovado", className: "text-red-300" };
  }

  return { label: status || "--", className: "text-pri-highlight" };
};

const CupomHeader = ({ cupom }) => {
  const dataEmissao =
    cupom.dt_emissao != null
      ? new Date(cupom.dt_emissao.replaceAll("-", "/"))
      : "--";
  const statusInfo = getStatusInfo(cupom.status);

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 w-full flex-1 text-base">
      <div className="flex flex-col gap-1 md:flex-1 min-w-0">
        <span className="font-paragraph text-pri-text">Chave de Acesso</span>
        <span className="meus-cupons-cupom-text-details break-all md:break-normal">
          {cupom.codigo?.replace(/(\d{4})/g, "$1 ") ?? "--"}
        </span>
      </div>

      <div className="flex flex-col gap-1 md:flex-1 min-w-0">
        <span className="font-paragraph text-pri-text">Data da compra</span>
        <span className="meus-cupons-cupom-text-details">
          {dataEmissao !== "--"
            ? dataEmissao.toLocaleDateString("pt-BR")
            : "--"}
        </span>
      </div>

      <div className="flex flex-col gap-1 md:flex-1 min-w-0">
        <span className="font-paragraph text-pri-text">Valor da Compra</span>
        <span className="meus-cupons-cupom-text-details">
          {cupom.valor_total != null
            ? `R$${String(cupom.valor_total).replace(".", ",")}`
            : "--"}
        </span>
      </div>

      <div className="flex flex-col gap-1 md:flex-1 min-w-0">
        <span className="font-paragraph text-pri-text">Status</span>
        <span className={`font-bold text-base ${statusInfo.className}`}>
          {statusInfo.label}
        </span>
      </div>
    </div>
  );
};

const CupomToggleIcon = ({ open, onClick }) => (
  <div
    className={`self-start md:self-center text-center text-2xl font-bold cursor-pointer duration-300 ease-in-out shrink-0 ${
      open ? "rotate-180" : ""
    }`}
    onClick={onClick}
  >
    <IoIosArrowDropdown className="text-pri-highlight" />
  </div>
);

const CupomDetails = ({ cupom, animate }) => {
  const details = [
    { label: "Nome da Loja", value: cupom.nome_filial || "--" },
    {
      label: "CNPJ da Loja",
      value:
        cupom.cnpj_filial?.replace(
          /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
          "$1.$2.$3/$4-$5",
        ) || "--",
    },
    {
      label: "Produtos Participantes",
      value: cupom.total_produtos_participantes ?? 0,
    },
    {
      label: "Produtos Aceleradores",
      value: cupom.total_produtos_impulsionadores ?? 0,
    },
    { label: "Números da Sorte", value: cupom.num_sorte ?? 0 },
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        style={{ overflow: "hidden" }}
        initial={{ height: 0, opacity: 1 }}
        animate={animate}
        exit={{ height: 0, opacity: 1 }}
        className={`${animate.height === "auto" ? "flex" : "hidden"} relative z-1 flex-col w-full bg-cont-bg-sec backdrop-blur-md border-x-3 border-b-3 border-acc-700 rounded-b-xl shadow-cont-pri`}
      >
        <div className="flex flex-col gap-2 px-4 py-6 md:p-8 text-base">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex flex-wrap items-center gap-x-4 gap-y-1"
            >
              <span className="font-paragraph text-pri-text">{item.label}</span>
              <span className="meus-cupons-cupom-text-details">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </m.div>
    </LazyMotion>
  );
};

export const Cupom = ({ cupom, onClick, open }) => {
  const animate = {
    transition: { type: "tween" },
    height: open ? "auto" : 0,
    opacity: open ? 1 : 0.5,
  };

  return (
    <div className="meus-cupons-cupom" onClick={onClick}>
      <div
        className={`relative z-2 flex flex-row items-start md:items-center justify-between gap-4 w-full px-4 py-6 md:p-8 bg-cont-bg-pri backdrop-blur-md border-3 border-acc-700 shadow-cont-pri ${
          open ? "rounded-t-xl" : "rounded-xl"
        }`}
      >
        <CupomHeader cupom={cupom} />
        <CupomToggleIcon open={open} />
      </div>
      <CupomDetails cupom={cupom} animate={animate} />
    </div>
  );
};
