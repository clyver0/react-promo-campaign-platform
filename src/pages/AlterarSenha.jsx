import { useEffect, useState } from "react";
import { Form } from "../Components/Form/Form.jsx";
import { Title } from "../Components/Title.jsx";
import api from "../services/api.js";
import { triggerSwal } from "../functions/swal.js";
import { form } from "../config/forms/formAlterarSenha";

export const AlterarSenha = () => {
  const [formData, setFormData] = useState({});
  const button = [
    {
      title: "Alterar Senha",
      width: "100%",
    },
  ];

  useEffect(() => {
    setFormData(form);
  }, []);

  async function handleSubmit(formData) {
    delete formData.confirmar_senha_acesso;
    formData.nova_senha_acesso = formData.senha_acesso;
    formData.senha_acesso = formData.senhaAtual;
    delete formData.senhaAtual;

    await api
      .put("/password", formData)
      .then((data) => {
        localStorage.removeItem("token");
        localStorage.setItem("token", data.token);

        triggerSwal({
          icon: "success",
          content: (
            <div className="flex flex-col items-center text-center gap-4 p-4">
              <h2 className="font-bold uppercase text-pri-900 text-2xl">
                Senha atualizada com sucesso!
              </h2>
            </div>
          ),
        }).then(() => window.location.reload());
      })
      .catch((error) => console.error("Erro:", error.message));
  }

  return (
    <main id="alterar-senha" className={`main-internas `} >
      <Title
        titleImg={"/images/titles/alterar-senha.webp"}
        alt={"Alterar-Senha"}
      />

      {Object.keys(formData).length > 0 && (
        <Form data={formData} handleSubmit={handleSubmit} button={button} containerSecondary={true} />
      )}
    </main>
  );
};
