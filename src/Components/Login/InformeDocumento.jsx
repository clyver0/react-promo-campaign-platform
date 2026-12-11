import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { form } from "../../config/forms/formInformeDocumento";
import api from "../../services/api";
import { Form } from "../Form/Form";
import { Title } from "../Title";
import { DEMO_TOKEN } from "../../mocks/demoData";

export const InformeDocumento = ({ setUser = null }) => {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    setFormData(form);
  }, []);

  async function handleSubmit(formData) {
    try {
      const data = await api.get(
        `/login?numero_documento=${formData.numero_documento}`,
      );

      // CPF com pré-cadastro da campanha anterior: pergunta se reutiliza os dados
      if (data.precadastrado) {
        localStorage.setItem("user", JSON.stringify(data.precadastrado));
        navigate("/precadastro/");
        return true;
      }

      if (!data.cadastrado) {
        localStorage.setItem("documento", formData.numero_documento);
        navigate("/cadastrar/");
        return true;
      }

      if (typeof setUser == "function") {
        setUser({
          documento: formData.numero_documento,
        });
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  }

  return (
    <main className="main-internas login-page">
      <Title
        titleImg="/images/titles/entrar.webp"
        alt="Entrar"
        className="title-entrar"
      />

      <div className="items-center justify-center flex flex-col gap-4 w-full">
        {Object.keys(formData).length > 0 && (
          <Form
            label="Informe seu CPF com que realizou suas compras."
            data={formData}
            handleSubmit={handleSubmit}
            button={[
              {
                title: "Entrar",
                fullWidth: true,
                icon: true,
              },
            ]}
          />
        )}

        {import.meta.env.VITE_DEMO_MODE === "true" && (
          <button
            type="button"
            onClick={() => {
              localStorage.setItem("token", DEMO_TOKEN);
              window.location.href = "/minhas-compras/";
            }}
            className="cursor-pointer rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950 shadow-md transition hover:bg-amber-300"
          >
            Entrar com conta Demo (1 clique)
          </button>
        )}
      </div>
    </main>
  );
};
