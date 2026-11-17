import { useMutation, useQuery } from "@tanstack/react-query";
import api from "../../src/services/api";
import { Form } from "../Components/Form/Form";
import { Title } from "../Components/Title";
import { form } from "../config/forms/formMeusDados";
import { triggerSwal } from "../functions/swal";
import { Loading } from "../Components/Loading";

export const MeusDados = () => {
  const button = [
    {
      title: "Alterar dados",
      icon: true,
    },
    {
      title: "Excluir dados",
      link: "/excluir-dados/",
      fill: "transparent",
      color: "secondary",
      className:"text-sm hover:translate-y-0"
    },
  ];

  const {
    data: formData = [],
    isLoading,
  } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const user = await api.get("/user");

      const formData = form.map((field) => ({
        ...field,
        value:
          typeof user[field.name] === "string"
            ? user[field.name]
            : "",
      }));

      formData[0].value = user.numero_documento;

      if (
        user.numero_documento <= 99999999999 &&
        user.numero_documento.length > 11
      ) {
        formData[0].value = user.numero_documento.substring(3);
      }

      // formData[2].value = new Date(
      //   user.dt_nascimento
      // ).toLocaleDateString("pt-BR", {
      //   timeZone: "UTC",
      // });

      // formData[3].value = user.sexo;

      // formData[4].value = user.cependereco.padStart(8, "0");

      // formData[7].value = user.numero_endereco;

      // formData[11].value = user.telefone;

      formData[2].value = user.email?.toLowerCase();

      formData[4].value = user.receberMensagens === "1";

      return formData;
    },
  });

  const { mutate: updateUser } = useMutation({
    mutationFn: async (data) => {
      const { confirma_email, ...userData } = data;

      // userData.complemento == "" &&
      //   delete userData.complemento;

      // userData.telefone = userData.telefone.replace(
      //   /[^\d]/g,
      //   ""
      // );

      // userData.dt_nascimento = `${userData.dt_nascimento.slice(
      //   6,
      //   10,
      // )}-${userData.dt_nascimento.slice(
      //   3,
      //   5,
      // )}-${userData.dt_nascimento.slice(
      //   0,
      //   2,
      // )}`;

      return api.put("/user", userData);
    },

    onSuccess: (data) => {
      localStorage.removeItem("token");
      localStorage.setItem("token", data.token);


      triggerSwal({
        icon: "success",
        content: (
          <div className="flex flex-col items-center text-center gap-4 p-4">
            <h2 className="font-bold uppercase text-pri-900 text-2xl">
              Alteração de Dados realizada com Sucesso
            </h2>
          </div>
        ),
      }).then(() => window.location.reload());
    },

    onError: (error) => {
      console.error("Erro:", error.message);
    },
  });

  const handleSubmit = (data) => {
    updateUser(data);
  };

  return (
    <>
      <main id="index" className="main-internas">
        <Title
          titleImg="/images/titles/meus-dados.webp"
          alt="Meus Dados"
        />

        {isLoading ? (
          <Loading />
        ) : (
          <Form
          containerSecondary={true}
            data={formData}
            handleSubmit={handleSubmit}
            button={button}
          />
        )}
      </main>
    </>
  );
};