import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CadastroForm } from "../Components/Cadastro/CadastroForm";
import { Title } from "../Components/Title";
import { Animation } from "../data/Animation";

// CPF guardado com 11 dígitos (ou 14 no pré-cadastro) → máscara xxx.xxx.xxx-xx
function mascaraCpf(doc) {
  const d = String(doc).replace(/\D/g, "");
  const cpf = d.length > 11 ? d.slice(-11) : d;
  return cpf
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

const { whileInView, viewport, ...inicio } = Animation(0.2);
const entradaFormulario = { ...inicio, animate: whileInView };

export const Cadastrar = () => {
  const navigate = useNavigate();
  const [dados, setDados] = useState(null);

  useEffect(() => {
    // O CPF vem do login; sem ele, volta para o login
    const documento = localStorage.getItem("documento");
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem("user"));
    } catch {
      user = null;
    }
    const doc = documento || user?.numero_documento || "";
    if (!doc) {
      navigate("/login/", { replace: true });
      return;
    }
    setDados({ documento: mascaraCpf(doc), user });
  }, [navigate]);

  if (!dados) return null;

  return (
    <main className="main-internas cadastrar-page">
      <Title titleImg="/images/titles/cadastrar.webp" alt="Cadastrar" />
      {/* cascata de entrada: título (0) → formulário (0,2 s).
          Bloco alto: com scale(0) o centro dele fica abaixo da tela e o whileInView nunca dispara
          (formulário invisível). Por isso anima ao montar (animate), não ao entrar na tela. */}
      <motion.div className="w-full flex justify-center" {...entradaFormulario}>
        <CadastroForm documento={dados.documento} user={dados.user} />
      </motion.div>
    </main>
  );
};
