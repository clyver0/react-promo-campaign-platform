import { Title } from "../Components/Title.jsx";
import { CupomForm } from "../Components/Form/CupomForm.jsx";

export const CadastrarCompra = () => {
  return (
    <section className="main-internas">
      <Title
        titleImg={"/images/titles/cadastrar-compra.webp"}
        alt={"Cadastrar Compra"}
        className="title-cadastrar-compra"
      />
      <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-8 lg:gap-16">
        <CupomForm />

        <div className="flex flex-col gap-4 items-center justify-center  w-fit ">
          <p className="text-2xl text-center font-extrabold text-pri-highlight leading-none">
            Exemplo de cupom fiscal:
          </p>
          <img
            src="/images/telas-internas/cadastrar-cupons/imagem-modelo-novo.webp"
            alt="Exemplo de cupom fiscal"
            className="w-[262px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};
