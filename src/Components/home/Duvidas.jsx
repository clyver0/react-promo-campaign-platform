import { useMutation } from "@tanstack/react-query";
import { form } from "../../../src/config/forms/formSac";
import api from "../../../src/services/api";
import { triggerSwal } from "../../functions/swal";
import { Faq } from "../Duvidas/Faq";
import { Form } from "../Form/Form";
import { Title } from "../Title";
import { motion } from "motion/react";
import { Animation } from "../../data/Animation";

export const Duvidas = () => {
  const { mutate: sendSac, isPending } = useMutation({
    mutationFn: (formData) => {
      const data = {
        ...formData,
        telefone: formData.telefone.replace(/[^\d]/g, ""),
      };

      return api.post("/sac", data);
    },

    onSuccess: () => {
      triggerSwal({
        icon: "success",
        content: (
          <div className="flex flex-col items-center text-center gap-4 p-4">
            <h2 className="font-bold uppercase text-pri-900 text-2xl">
              Mensagem enviada!
            </h2>

            <p className="text-pri-700">
              Aguarde que em breve iremos retornar sua mensagem!
            </p>
          </div>
        ),
      }).then(() => window.location.reload());
    },

    onError: (error) => {
      console.error("Erro:", error);
    },

  });
  const button = [
    {
      title: isPending ? "Enviando..." : "Enviar",
      primary: true,
      icon: true,
      disabled: isPending
    },
  ];



  const handleSubmit = (formData) => {
    sendSac(formData);
  };

  return (
    <section id="duvidas" className="main-internas">
      <Title
        alt="Dúvidas"
        titleImg="/images/titles/duvidas.webp"
        className="title-duvidas"
      />
      <div className="content-internas">
        <motion.div
          {...Animation()}
          className="w-full flex flex-col items-center justify-center gap-4"
        >
          <Faq />
        </motion.div>
        <motion.div
          {...Animation()}
          className="text-center flex flex-col items-center gap-8 text-duvidas-details w-full relative"
        >
          <div
            id="contato"
            className="w-full justify-center items-center max-w-6xl flex gap-8 md:gap-12 flex-col mt-8"
          >
            <h2 className="duvidas-contato-title">
              Entre em contato
            </h2>
            <Form
            containerSecondary={true}
              containerClass="duvidas-contato-form-container bg-cont-bg-sec! shadow-cont-sec!"
              data={form}
              handleSubmit={handleSubmit}
              button={button}

            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};