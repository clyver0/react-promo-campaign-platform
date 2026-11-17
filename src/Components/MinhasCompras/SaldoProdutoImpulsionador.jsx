import { BiSolidStar } from "react-icons/bi";

export const SaldoProdutoImpulsionador = ({ chancesSaldoImpulsionador }) => {

  return (
    <div className="saldo-produto">

      <div className="text-white md:w-3/4  flex flex-col  p-4 md:p-6  ">

        <p className="w-full  flex gap-2  items-center ">

          <span className="font-extrabold font-paragraph text-base md:text-lg  "> Ganhe <b className=" saldo-details-text">8 números da sorte</b> e <b className=" saldo-details-text">8  chances </b>a cada <b className=" saldo-details-text">produtos impulsionador</b>  </span><span className="bg-secondary bg-cover h-8 w-8 rounded-full flex items-center justify-center aspect-square"> <BiSolidStar className="text-sec-700" /></span>       </p>
        <p className=" "> *Válido após acumular ao menos R$100,00.
        </p>




      </div>
      <div className="saldo-bg-secondary  ">
        <p className="text-center  pb-2 ">
          Acumulados por <span className="text-sec-700">produtos impulsionadores</span>
        </p>

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="flex flex-col gap-1 items-center justify-between">
            <p className="">Nºs da Sorte </p>
            <p className="text-sec-700 text-2xl">{chancesSaldoImpulsionador}</p>
          </div>
          <div className="flex flex-col gap-1 items-center justify-between">
            <p>Chances </p>
            <p className="text-sec-700 text-2xl">{chancesSaldoImpulsionador}</p>
          </div>
        </div>
      </div>
    </div >
  );
};
