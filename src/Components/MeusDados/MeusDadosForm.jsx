import { useMemo, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { AiFillWarning } from "react-icons/ai";
import Container from "../Container";
import { Button } from "../Button";
import { SwalModal } from "../SwalModal";
import { Input } from "../Form/Input";
import { Select } from "../Form/Select";
import api from "../../services/api";
import * as masks from "../../functions/form/masks";
import { validate } from "../../functions/form/validation";
import { buscarEnderecoPorCep } from "../../functions/utils";
import { anos, dias, generos, meses, ufs } from "../../config/forms/formCadastro";

// Layout e campos iguais ao Cadastro (Figma 2027): usa as classes .cadastro-* de cadastrar.css (só leitura).
// Ajustes desta página ficam em meus-dados.css, escopados em .meus-dados-page.

const s = (x) => (typeof x === "string" || typeof x === "number" ? String(x) : "");

// CPF guardado com 11 dígitos (ou 14, com zeros à esquerda) → xxx.xxx.xxx-xx
function mascaraCpf(doc) {
  const d = s(doc).replace(/\D/g, "");
  const cpf = d.length > 11 ? d.slice(-11) : d;
  return cpf
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// Cadastro do banco (GET /user?db) → valores do formulário
export function valoresDoUsuario(user) {
  const [ano = "", mes = "", dia = ""] = s(user?.dt_nascimento).slice(0, 10).split("-");
  const cepNum = s(user?.cependereco).replace(/\D/g, "");
  const email = s(user?.email).toLowerCase();
  return {
    documento: mascaraCpf(user?.numero_documento),
    diaNascimento: dia,
    mesNascimento: mes,
    anoNascimento: ano,
    genero: s(user?.sexo).toUpperCase(),
    cep: cepNum ? masks.cep(cepNum.padStart(8, "0")) || "" : "",
    endereco: s(user?.endereco),
    bairro: s(user?.bairro),
    numero: s(user?.numero_endereco),
    complemento: s(user?.complemento),
    uf: s(user?.uf).toUpperCase(),
    cidade: s(user?.cidade),
    // o back grava o número em "telefone"; "whatsapp" costuma vir nulo
    whatsapp: masks.telefone(s(user?.telefone || user?.whatsapp)) || "",
    email,
    confirmarEmail: email,
    mailing: s(user?.receberMensagens) === "1" || user?.receberMensagens === true,
  };
}

// Valores do formulário → corpo do PUT /user. Só colunas que o back aceita (validations.php recusa as outras).
export function corpoDoEnvio(v) {
  return {
    dt_nascimento: `${v.anoNascimento}-${v.mesNascimento}-${v.diaNascimento}`,
    sexo: v.genero,
    telefone: v.whatsapp.replace(/\D/g, ""),
    email: v.email.trim(),
    cependereco: v.cep.replace(/\D/g, ""),
    endereco: v.endereco.trim(),
    numero_endereco: v.numero.trim(),
    complemento: v.complemento.trim(),
    bairro: v.bairro.trim(),
    cidade: v.cidade.trim(),
    uf: v.uf,
    receberMensagens: !!v.mailing, // o back exige booleano
  };
}

// O back grava tudo em maiúsculas e responde erro ("Nenhum dado foi atualizado!") se nada mudou
const comparavel = (corpo) =>
  JSON.stringify(Object.fromEntries(Object.entries(corpo).map(([k, x]) => [k, typeof x === "string" ? x.toUpperCase() : x])));

const ordem = ["nascimento", "genero", "cep", "endereco", "bairro", "numero", "uf", "cidade", "whatsapp", "email", "confirmarEmail"];

function modalSucesso(titulo, aoFechar) {
  return SwalModal({
    icon: true,
    secondary: false,
    showCloseButton: false,
    children: <h2 className="cadastro-modal-titulo">{titulo}</h2>,
    button: (
      <Button fill="outline" color="secondary" icon className="w-full" onClick={aoFechar}>
        Ok
      </Button>
    ),
  });
}

export const MeusDadosForm = ({ user, onAtualizado }) => {
  const [inicial] = useState(() => valoresDoUsuario(user));
  const [values, setValues] = useState(inicial);
  const [erroData, setErroData] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const set = (name, value) => setValues((prev) => ({ ...prev, [name]: value }));

  // "Alterar dados" só habilita quando algo que vai para a API mudou (o back recusa envio sem mudança)
  const alterado = useMemo(
    () => comparavel(corpoDoEnvio(values)) !== comparavel(corpoDoEnvio(inicial)),
    [values, inicial],
  );

  function handleInput(e) {
    const { name, value } = e.target;
    const mask = name === "whatsapp" ? masks.telefone : masks[name];
    set(name, typeof mask === "function" ? (mask(value) ?? "") : value);

    if (name === "cep" && value.length === 9) {
      buscarEnderecoPorCep(value.replace("-", "")).then((end) => {
        if (!end) return;
        setValues((prev) => ({
          ...prev,
          endereco: end.logradouro || prev.endereco,
          bairro: end.bairro || prev.bairro,
          cidade: end.localidade || prev.cidade,
          uf: end.uf || prev.uf,
        }));
      });
    }
  }

  function handleSelect(e) {
    set(e.target.name, e.target.value);
    if (/Nascimento$/.test(e.target.name)) setErroData(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (enviando || !alterado) return;

    let primeiroErro = null;
    for (const campo of ordem) {
      if (campo === "nascimento") {
        const { diaNascimento: d, mesNascimento: m, anoNascimento: a } = values;
        const res = d && m && a ? await validate("nascimento", `${d}/${m}/${a}`) : "Data de Nascimento Obrigatória";
        if (res !== true) {
          setErroData(res);
          primeiroErro ??= "diaNascimento";
        }
        continue;
      }
      if ((await validate(campo, values[campo])) === true) continue;
      // o Input/Select mostra o erro ao perder o foco
      document.getElementById(campo)?.focus();
      document.getElementById(campo)?.blur();
      primeiroErro ??= campo;
    }
    if (primeiroErro) {
      document.getElementById(primeiroErro)?.focus();
      return;
    }

    const corpo = corpoDoEnvio(values);

    setEnviando(true);
    try {
      const data = await api.put("/user", corpo);
      if (data?.token) localStorage.setItem("token", data.token);
      await modalSucesso("Dados alterados com sucesso!");
      onAtualizado?.();
    } catch (error) {
      // o interceptor da api já mostra a mensagem do back
      console.error("Erro:", error);
    } finally {
      setEnviando(false);
    }
  }

  async function excluir() {
    if (enviando) return;
    setEnviando(true); // trava "Alterar dados" e "Excluir dados" até a resposta
    try {
      await api.delete("/user");
    } catch (error) {
      console.error("Erro:", error);
      setEnviando(false);
      return;
    }
    // sai da conta sem apagar o resto do localStorage (pwd, aceite de cookies…)
    ["token", "documento", "user"].forEach((k) => localStorage.removeItem(k));
    await modalSucesso("Dados excluídos com sucesso!");
    window.location.assign("/");
  }

  function confirmarExclusao() {
    SwalModal({
      secondary: false,
      children: (
        <div className="meus-dados-excluir">
          <AiFillWarning className="meus-dados-excluir-icone" aria-hidden="true" />
          <h2 className="cadastro-modal-titulo">Atenção!</h2>
          <p>
            Ao prosseguir a exclusão de dados você aceitará que o pedido de exclusão resultará na cessação do tratamento dos
            seus dados para os fins de participação nessa promoção, bem como na invalidação dos números da sorte
            eventualmente a você atribuídos, <strong>não podendo ser requeridos de volta, em hipótese alguma</strong>. Seus
            dados serão mantidos no banco de dados para fins de cumprimento de obrigação legal perante à SPA (Secretaria de
            Prêmios e Apostas).
          </p>
        </div>
      ),
      button: (
        <div className="meus-dados-excluir-botoes">
          {/* o SwalModal fecha o pop-up a cada clique dentro deste bloco */}
          <Button color="secondary" icon className="w-full">
            Manter Dados
          </Button>
          <Button fill="transparent" color="secondary" className="meus-dados-excluir-link" onClick={excluir}>
            Excluir dados
          </Button>
        </div>
      ),
    });
  }

  const campo = (rotulo, nome, extra = {}) => (
    <Input
      label={rotulo}
      type="text"
      name={nome}
      value={values[nome]}
      placeholder={extra.placeholder}
      disabled={extra.disabled}
      onInput={handleInput}
    />
  );

  const select = (rotulo, nome, opcoes, padrao) => (
    <Select label={rotulo} name={nome} value={values[nome]} onChange={handleSelect} options={opcoes} optionDefault={padrao} />
  );

  return (
    <Container secondary animate={false} className="meus-dados-container">
      <form className="cadastro-form" onSubmit={handleSubmit} noValidate>
        <div className="cadastro-linha">
          <div className="cadastro-col">{campo("CPF*", "documento", { placeholder: "xxx.xxx.xxx-xx", disabled: true })}</div>
        </div>

        <div className="cadastro-linha cadastro-linha-2">
          <div className="cadastro-col cadastro-data">
            <span className="cadastro-rotulo-data">Data de Nascimento*</span>
            <div className="cadastro-data-selects">
              {select("Dia", "diaNascimento", dias, "00")}
              {select("Mês", "mesNascimento", meses, "Mês")}
              {select("Ano", "anoNascimento", anos, "0000")}
            </div>
            {erroData && (
              <p id="error-nascimento" className="cadastro-erro">
                {erroData}
              </p>
            )}
          </div>
          <div className="cadastro-col">{select("Gênero", "genero", generos, "Selecione seu gênero")}</div>
        </div>

        <div className="cadastro-linha cadastro-linha-cep">
          <div className="cadastro-col">{campo("CEP*", "cep", { placeholder: "00000-000" })}</div>
          <div className="cadastro-col">{campo("Endereço*", "endereco", { placeholder: "Avenida Logradouro" })}</div>
        </div>

        <div className="cadastro-linha cadastro-linha-bairro">
          <div className="cadastro-col cadastro-bairro">{campo("Bairro*", "bairro", { placeholder: "Parque Bairro" })}</div>
          <div className="cadastro-col cadastro-numero">{campo("Número*", "numero", { placeholder: "123" })}</div>
          <div className="cadastro-col cadastro-complemento">{campo("Complemento", "complemento", { placeholder: "Apto 123" })}</div>
        </div>

        <div className="cadastro-linha cadastro-linha-uf">
          <div className="cadastro-col cadastro-uf">{select("UF*", "uf", ufs, "UF")}</div>
          <div className="cadastro-col cadastro-cidade">{campo("Cidade*", "cidade", { placeholder: "Cidade ou Município" })}</div>
        </div>

        <div className="cadastro-linha">
          <div className="cadastro-col">{campo("WhatsApp*", "whatsapp", { placeholder: "(11) 00000-0000" })}</div>
        </div>

        <div className="cadastro-linha cadastro-linha-2">
          <div className="cadastro-col">{campo("E-mail*", "email", { placeholder: "nome@provedor.com.br" })}</div>
          <div className="cadastro-col">{campo("Confirme seu E-mail*", "confirmarEmail", { placeholder: "nome@provedor.com.br" })}</div>
        </div>

        <div className="cadastro-aceite">
          <div className="cadastro-aceite-linha">
            <input
              id="mailing"
              name="mailing"
              type="checkbox"
              checked={values.mailing}
              onChange={(e) => set("mailing", e.target.checked)}
            />
            <label htmlFor="mailing" className="cadastro-aceite-texto">
              Aceito receber comunicações e promoções da <strong>APAS</strong> por e-mail, SMS e WhatsApp
            </label>
          </div>
        </div>

        <div className="meus-dados-botoes">
          <Button
            type="submit"
            icon={!enviando}
            className="w-full"
            disabled={enviando || !alterado}
            ariaLabel={!alterado && !enviando ? "Alterar dados (altere algum campo para habilitar)" : undefined}
          >
            {enviando ? <FaSpinner className="motion-safe:animate-spin h-4 w-4 mx-auto" aria-label="Enviando..." /> : "Alterar dados"}
          </Button>
          <Button fill="transparent" color="secondary" onClick={confirmarExclusao} disabled={enviando}>
            Excluir dados
          </Button>
        </div>
      </form>
    </Container>
  );
};
