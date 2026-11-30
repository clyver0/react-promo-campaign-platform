import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "motion/react";
import { Animation } from "../data/Animation";
import { titlePages } from "../data/titlePages";
import { FaSpinner } from "react-icons/fa";
import Container from "../Components/Container";
import { Button } from "../Components/Button";
import { Input } from "../Components/Form/Input";
import { SwalModal } from "../Components/SwalModal";
import { Title } from "../Components/Title";
import { validate } from "../functions/form/validation";
import { triggerSwal } from "../functions/swal";
import api from "../services/api";

// O e-mail de recuperação (back: recoveryPasswordContentEmail.php) leva para /recuperar-senha/<pin>/
export const RecuperarSenha = () => {
  const { token: pin } = useParams();
  const [values, setValues] = useState({ senha: "", confirmarSenha: "" });
  const [enviando, setEnviando] = useState(false);

  // O App.jsx casa o título da aba pelo caminho exato; aqui o caminho leva o PIN
  useEffect(() => {
    const t = titlePages.find((p) => p.path === "/recuperar-senha/:token/")?.title;
    if (t) document.title = t;
  }, []);

  const handleInput = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  // botão só habilita com os dois campos preenchidos (regras e confirmação são conferidas no envio)
  const preenchido = values.senha.trim() !== "" && values.confirmarSenha.trim() !== "";

  async function handleSubmit(e) {
    e.preventDefault();
    if (enviando || !preenchido) return;

    let primeiroErro = null;
    for (const campo of ["senha", "confirmarSenha"]) {
      if ((await validate(campo, values[campo])) === true) continue;
      document.getElementById(campo)?.focus();
      document.getElementById(campo)?.blur();
      primeiroErro ??= campo;
    }
    if (primeiroErro) {
      document.getElementById(primeiroErro)?.focus();
      return;
    }

    setEnviando(true);
    try {
      // PIN inválido ou já usado → 401. O api.js trata todo 401 como sessão vencida e manda para /login/ sem
      // mensagem; aqui o 401 chega como resposta (validateStatus) para mostrar o motivo ao participante.
      const res = await api.put(
        "/recovery",
        { pin, senha_acesso: values.senha },
        { validateStatus: (status) => status < 500 },
      );
      if (res && typeof res === "object" && typeof res.message === "string") {
        triggerSwal({
          icon: "error",
          html: `
            <div class="flex flex-col items-center text-center gap-4 p-4">
              <h2 class="font-bold uppercase text-pri-900 text-2xl">Link inválido ou expirado</h2>
              <p class="text-pri-700">Solicite uma nova recuperação de senha na página de login.</p>
            </div>`,
        }).then(() => window.location.assign("/login/"));
        return;
      }

      await SwalModal({
        icon: true,
        secondary: false,
        showCloseButton: false,
        allowOutsideClick: false,
        allowEscapeKey: false,
        children: <h2 className="cadastro-modal-titulo">Nova senha cadastrada com sucesso!</h2>,
        button: (
          <Button fill="outline" color="secondary" icon className="w-full">
            Ok
          </Button>
        ),
      });
      window.location.assign("/login/");
    } catch (error) {
      // validação do back (400) já aparece pelo interceptor da api
      console.error("Erro:", error);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="main-internas senha-page recuperar-senha-page">
      <Title titleImg="/images/titles/recuperar-senha.webp" alt="Recuperar Senha" />

      {/* cascata: título (0, no próprio Title) → container (0,2) → botão (0,4) */}
      <motion.div className="w-full flex justify-center" {...Animation(0.2)}>
      <Container animate={false}>
        <form className="senha-form" onSubmit={handleSubmit} noValidate>
          <p className="senha-texto">Cadastre uma nova senha</p>
          <div className="senha-linha">
            <Input label="Informe sua nova senha" type="password" name="senha" value={values.senha} placeholder="*************" onInput={handleInput} />
          </div>
          <div className="senha-linha">
            <Input label="Confirme sua nova senha" type="password" name="confirmarSenha" value={values.confirmarSenha} placeholder="*************" onInput={handleInput} />
          </div>
          <motion.div className="senha-botao" {...Animation(0.4)}>
            <Button type="submit" icon={!enviando} className="w-full" disabled={enviando || !preenchido}>
              {enviando ? <FaSpinner className="motion-safe:animate-spin h-4 w-4 mx-auto" aria-label="Enviando..." /> : "Alterar Senha"}
            </Button>
          </motion.div>
        </form>
      </Container>
      </motion.div>
    </main>
  );
};
