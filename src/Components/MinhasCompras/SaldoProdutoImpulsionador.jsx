export const SaldoProdutoImpulsionador = ({ chancesSaldoImpulsionador }) => {
  return (
    <div className="saldo-produto">
      <div className="text-pri-text flex-1 flex flex-col justify-center gap-1 px-4 py-6 md:p-8">
        <p className="font-title text-lg md:text-xl text-pri-text">
          Ganhe <span className="saldo-details-text">8 números da sorte</span> e{" "}
          <span className="saldo-details-text">8 chances</span> a cada{" "}
          <span className="saldo-details-text">produto acelerador</span>*
        </p>
        <p className="font-paragraph text-sm md:text-base text-pri-text">
          *Válido após acumular ao menos R$100,00
        </p>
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
              {chancesSaldoImpulsionador}
            </p>
          </div>
          <div className="flex flex-col gap-2 items-center justify-between">
            <p className="text-lg font-title text-pri-text">Chances</p>
            <p className="text-sec-highlight text-3xl font-extrabold">
              {chancesSaldoImpulsionador}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
