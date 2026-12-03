import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { form } from "../../config/forms/formInformeDocumento";
import api from "../../services/api";
import { Form } from "../Form/Form";
import { Title } from "../Title";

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

      <div className="items-center justify-center flex w-full">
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
      </div>
    </main>
  );
};
