import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { form } from "../../config/forms/formInformeDocumento";
import api from "../../services/api";
import { Form } from "../Form/Form";
import { Subtitle } from "../Subtitle";
import { Title } from "../Title";
import { Button } from "../Button";
import { useSearchParams } from "react-router-dom";
import Container from "../Container";
import { SwalModal } from "../SwalModal";
import { useSiteInfo } from "../../data/siteInfo";
import { AiFillWarning } from "react-icons/ai";

export const InformeDocumento = ({ setUser = null }) => {
  const { campaignName } = useSiteInfo();
  const [searchParams] = useSearchParams();
  const origin = searchParams.get("origin");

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

      if (data.funcionario) {
        await SwalModal({
          children: (
            <div className="flex flex-col items-center  text-center gap-4 p-4">
              <AiFillWarning className="text-red-500 w-12 h-auto object-contian aspect-square " />
              <h2 className="font-title text-red-500 text-2xl">
                Sua participação não é permitida!
              </h2>

              <p className="">
                Visando manter a integridade desta promoção, fica estabelecida a
                seguinte regra:
              </p>

              <p className="">
                Não é permitida a participação na promoção{" "}
                <span className="text-sec-highlight">{campaignName}</span> de
                colaboradores da empresa.
              </p>
            </div>
          ),
        });
        navigate("/");
        return true;
      }

      if (!data.cliente_barbosa) {
        await SwalModal({
          children: (
            <>
              <img
                className="w-32 h-auto object-contain aspect-square"
                src="/images/base/clube-barbosa.webp"
              ></img>
              <h2 className="font-title leading-none text-2xl text-orange-500">
                Você não tem cadastro no Clube Barbosa!
              </h2>

              <p className="">
                Para participar desta campanha,{" "}
                <span className="text-sec-highlight">
                  {" "}
                  você precisa se cadastrar no Clube Barbosa.
                </span>{" "}
                Se cadastre agora e concorra a diversos prêmios!
              </p>

              <Button
                link="https://play.google.com/store/apps/details?id=br.com.gsgroup.zoombox.silvaebarbosa&hl=pt_BR&gl=US"
                className=" w-full"
                target="_blank"
                icon={true}
                color="secondary"
              >
                CADASTRAR AGORA
              </Button>
            </>
          ),
        });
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

      // triggerSwal('Usuário cadastrado, efetue o login.', '', 'error');
    } catch (error) {
      console.error("Erro:", error);
    }
  }

  const userClickedLogin = origin === "entrar";

  return (
    <main className=" main-internas ">
      <Title
        className={"h-20"}
        titleImg={
          !userClickedLogin
            ? "/images/titles/cadastrar.webp"
            : "/images/titles/entrar.webp"
        }
        alt={!userClickedLogin ? "Cadastrar" : "Entrar"}
        text={!userClickedLogin ? "Cadastre-se" : "Login"}
      />

      <div className=" items-center justify-center flex w-full ">
        {Object.keys(formData).length > 0 && (
          <Form
            label={
              typeof setUser != "function"
                ? "Se você ainda não é cadastrado, informe seu CPF:"
                : "Informe o CPF cadastrado no Clube Barbosa:"
            }
            data={formData}
            handleSubmit={handleSubmit}
            button={[
              {
                title: typeof setUser != "function" ? "Cadastrar" : "Avançar",
                fullWidth: true,
                icon: true,
                color: "secondary",
              },
              {
                title: "Não tenho cadastro no Clube Barbosa",
                fullWidth: true,
                target: "_blank",
                link: "https://play.google.com/store/apps/details?id=br.com.gsgroup.zoombox.silvaebarbosa&hl=pt_BR&gl=US",
                fill: "transparent",
                color: "secondary",
              },
            ]}
          />
        )}
      </div>
    </main>
  );
};
