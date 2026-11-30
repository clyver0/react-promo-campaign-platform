import { useState } from "react";
import { motion } from "motion/react";
import { FaSpinner } from "react-icons/fa";
import { Animation } from "../data/Animation";
import Container from "../Components/Container";
import { Button } from "../Components/Button";
import { Input } from "../Components/Form/Input";
import { SwalModal } from "../Components/SwalModal";
import { Title } from "../Components/Title";
import { validate } from "../functions/form/validation";
import api from "../services/api";

const vazio = { senhaAtual: "", senha: "", confirmarSenha: "" };

export const AlterarSenha = () => {
  const [values, setValues] = useState(vazio);
  const [enviando, setEnviando] = useState(false);
  // remonta os campos (limpa os ícones de validação) depois de trocar a senha
  const [versao, setVersao] = useState(0);

  const handleInput = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  // botão só habilita com os três campos preenchidos (regras e confirmação são conferidas no envio)
  const preenchido = Object.values(values).every((v) => v.trim() !== "");

  async function handleSubmit(e) {
    e.preventDefault();
    if (enviando || !preenchido) return;

    let primeiroErro = null;
    for (const campo of ["senhaAtual", "senha", "confirmarSenha"]) {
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
      // senha errada → 400 "Senha atual incorreta!" (o interceptor da api mostra)
      const data = await api.put("/password", {
        senha_acesso: values.senhaAtual,
        nova_senha_acesso: values.senha,
      });
      if (data?.token) localStorage.setItem("token", data.token);
      setValues(vazio);
      setVersao((v) => v + 1);
      SwalModal({
        icon: true,
        secondary: false,
        showCloseButton: false,
        children: <h2 className="cadastro-modal-titulo">Senha alterada com sucesso!</h2>,
        button: (
          <Button fill="outline" color="secondary" icon className="w-full">
            Ok
          </Button>
        ),
      });
    } catch (error) {
      console.error("Erro:", error);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="main-internas senha-page alterar-senha-page">
      <Title titleImg="/images/titles/alterar-senha.webp" alt="Alterar Senha" />

      {/* cascata: título (0, no próprio Title) → container (0,2) → botão (0,4) */}
      <motion.div className="w-full flex justify-center" {...Animation(0.2)}>
      <Container secondary animate={false}>
        <form className="senha-form" onSubmit={handleSubmit} noValidate key={versao}>
          <div className="senha-linha">
            <Input label="Digite sua senha atual" type="password" name="senhaAtual" value={values.senhaAtual} placeholder="**********" onInput={handleInput} />
          </div>
          <div className="senha-linha senha-linha-2">
            <Input label="Digite sua senha nova" type="password" name="senha" value={values.senha} placeholder="**********" onInput={handleInput} />
            <Input label="Confirme sua senha nova" type="password" name="confirmarSenha" value={values.confirmarSenha} placeholder="**********" onInput={handleInput} />
          </div>
          <motion.div className="senha-botao" {...Animation(0.4)}>
            <Button type="submit" icon={!enviando} className="w-full" disabled={enviando || !preenchido}>
              {enviando ? <FaSpinner className="motion-safe:animate-spin h-4 w-4 mx-auto" aria-label="Enviando..." /> : "Alterar senha"}
            </Button>
          </motion.div>
        </form>
      </Container>
      </motion.div>
    </main>
  );
};
