export const Saldo = ({ saldo = 0, dividendo }) => {
  const saldoAtual = (saldo ?? 0) % 200;
  const porcentagem = (saldoAtual * 100) / dividendo;
  const resto = dividendo - saldoAtual;
  const larguraBarra = Math.min(Math.max(porcentagem, 0), 100);

  return (
    <div className="saldo">
      <div className="text-saldo flex flex-col justify-center w-full mx-auto gap-4 items-center text-center md:text-left">
        <div className="w-full flex flex-col gap-1">
          <p className="font-title text-lg md:text-xl text-pri-text">
            Ganhe <span className="saldo-details-text">1 número da sorte</span> e{" "}
            <span className="saldo-details-text">1 chance</span> a cada{" "}
            <span className="saldo-details-text">R$ 100,00</span> em pedidos acumulativos.*
          </p>
          <p className="font-paragraph text-sm md:text-base text-pri-text">
            *A partir de R$10,00 em qualquer produto nas redes participantes.
          </p>
        </div>

        <div className="saldo-barra-bg rounded-full w-full overflow-hidden">
          <div
            className="saldo-barra rounded-full px-2 py-0.5 flex items-center justify-end transition-all duration-300 min-w-fit"
            style={{ width: `${larguraBarra}%` }}
          >
            <span className="text-base md:text-lg text-alt-pink font-title leading-none whitespace-nowrap">
              {Math.floor(porcentagem)}%
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 text-lg md:text-xl font-extrabold">
          <p className="text-pri-text">
            Comprados{" "}
            <span className="text-sec-highlight text-2xl">
              R${parseFloat(saldoAtual.toFixed(2)).toFixed(2)}
            </span>
          </p>

          <p className="text-pri-text">
            Faltam{" "}
            <span className="text-alt-blue text-2xl">
              R${parseFloat(resto.toFixed(2)).toFixed(2)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
