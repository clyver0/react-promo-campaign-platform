import { useEffect, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import Container from "../Container";
import { Button } from "../Button";
import { ModalPDF } from "../ModalPDF";
import { SwalModal } from "../SwalModal";
import { Input } from "../Form/Input";
import { Select } from "../Form/Select";
import api from "../../services/api";
import { useSiteInfo } from "../../data/siteInfo";
import * as masks from "../../functions/form/masks";
import { validate } from "../../functions/form/validation";
import { buscarEnderecoPorCep } from "../../functions/utils";
import {
  anos,
  dias,
  generos,
  meses,
  ordemValidacao,
  ufs,
  valoresIniciais,
} from "../../config/forms/formCadastro";

// Dados do pré-cadastro (login) → valores do formulário
function valoresDoPreCadastro(user) {
  if (!user) return {};
  const s = (x) => (typeof x === "string" || typeof x === "number" ? String(x) : "");
  const v = {};
  v.nome = s(user.nome);
  const [ano, mes, dia] = s(user.dt_nascimento).slice(0, 10).split("-");
  if (ano && mes && dia) {
    v.anoNascimento = ano;
    v.mesNascimento = mes;
    v.diaNascimento = dia;
  }
  v.genero = s(user.sexo);
  v.cep = masks.cep(s(user.cependereco).replace(/\D/g, "").padStart(8, "0")) || "";
  v.endereco = s(user.endereco);
  v.bairro = s(user.bairro);
  v.numero = s(user.numero_endereco);
  v.complemento = s(user.complemento);
  v.uf = s(user.uf);
  v.cidade = s(user.cidade);
  v.whatsapp = masks.telefone(s(user.whatsapp || user.telefone));
  v.email = s(user.email);
  v.mailing = s(user.receberMensagens) === "1";
  return v;
}

function Aceite({ name, checked, onChange, error, children }) {
  return (
    <div className="cadastro-aceite">
      <div className="cadastro-aceite-linha">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          className={error ? "cadastro-checkbox-erro" : ""}
        />
        <p className="cadastro-aceite-texto">{children}</p>
      </div>
      {error && (
        <p id={`error-${name}`} className="cadastro-erro">
          {error}
        </p>
      )}
    </div>
  );
}

export const CadastroForm = ({ documento = "", user = null }) => {
  const { regulamento, politica } = useSiteInfo();
  const [values, setValues] = useState({ ...valoresIniciais, documento });
  const [erroData, setErroData] = useState(null);
  const [erroAceites, setErroAceites] = useState({});
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    setValues((prev) => ({ ...prev, ...valoresDoPreCadastro(user), ...(documento ? { documento } : {}) }));
  }, [user, documento]);

  function set(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  // Máscara pelo nome do campo (as mesmas do restante do site)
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

  function handleAceite(e) {
    set(e.target.name, e.target.checked);
    setErroAceites((prev) => ({ ...prev, [e.target.name]: null }));
  }

  // O back só aceita o cadastro com regulamento e política aceitos (true); o botão fica indisponível até lá
  const aceitou = values.regulamento && values.politica;

  async function handleSubmit(e) {
    e.preventDefault();
    if (enviando || !aceitou) return;

    let primeiroErro = null;
    const marcar = (id) => {
      if (!primeiroErro) primeiroErro = id;
    };

    // CPF vindo do login fica travado; acesso direto à página deixa o CPF editável (e validado)
    const ordem = documento ? ordemValidacao : ["documento", ...ordemValidacao];
    for (const campo of ordem) {
      if (campo === "nascimento") {
        const { diaNascimento: d, mesNascimento: m, anoNascimento: a } = values;
        const res = d && m && a ? await validate("nascimento", `${d}/${m}/${a}`) : "Data de Nascimento Obrigatória";
        if (res !== true) {
          setErroData(res);
          ["diaNascimento", "mesNascimento", "anoNascimento"].forEach((n) => {
            document.getElementById(n)?.focus();
            document.getElementById(n)?.blur();
          });
          marcar("diaNascimento");
        }
        continue;
      }

      const res = await validate(campo, values[campo]);
      if (res === true) continue;

      if (campo === "regulamento" || campo === "politica") {
        setErroAceites((prev) => ({ ...prev, [campo]: res }));
      } else {
        // o Input/Select mostra o erro ao perder o foco
        document.getElementById(campo)?.focus();
        document.getElementById(campo)?.blur();
      }
      marcar(campo);
    }

    if (primeiroErro) {
      document.getElementById(primeiroErro)?.focus();
      return;
    }

    const payload = {
      numero_documento: values.documento.replace(/\D/g, ""),
      nome: values.nome.trim(),
      dt_nascimento: `${values.anoNascimento}-${values.mesNascimento}-${values.diaNascimento}`,
      sexo: values.genero,
      telefone: values.whatsapp.replace(/\D/g, ""),
      email: values.email.trim(),
      cependereco: values.cep.replace(/\D/g, ""),
      endereco: values.endereco.trim(),
      numero_endereco: values.numero.trim(),
      bairro: values.bairro.trim(),
      cidade: values.cidade.trim(),
      uf: values.uf,
      senha_acesso: values.senha,
      politica_privacidade: true,
      leu_aceitou_regulamento: true,
      receberMensagens: values.mailing, // o back exige booleano (validations.php)
    };
    if (values.complemento.trim()) payload.complemento = values.complemento.trim();

    setEnviando(true);
    try {
      const data = await api.post("/user", payload);
      localStorage.setItem("token", data.token);
      localStorage.removeItem("user");
      localStorage.removeItem("documento");
      await SwalModal({
        icon: true,
        secondary: false,
        showCloseButton: false,
        allowOutsideClick: false,
        allowEscapeKey: false,
        children: <h2 className="cadastro-modal-titulo">Cadastro realizado com sucesso!</h2>,
        button: (
          <Button
            fill="outline"
            color="secondary"
            icon
            className="w-full"
            onClick={() => window.location.assign("/minhas-compras/")}
          >
            Ver minhas compras
          </Button>
        ),
      });
    } catch (error) {
      // o interceptor da api já mostra a mensagem do back
      console.error("Erro:", error);
    } finally {
      setEnviando(false);
    }
  }

  const campo = (rotulo, nome, extra = {}) => (
    <Input
      label={rotulo}
      type={extra.type || "text"}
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

  const linkPdf = (texto, titulo, titulos, arquivos) => (
    <ModalPDF title={titulo} PdfTitles={titulos} files={arquivos} text={texto} button={false} className="cadastro-link" />
  );
  const linkRegulamento = regulamento && linkPdf("REGULAMENTO", "Regulamento", ["sorteio", "vale-brinde"], [regulamento.sorteio, regulamento.valeBrinde]);
  const linkPolitica = (texto) => politica && linkPdf(texto, "Política de Privacidade", ["política de privacidade"], [politica]);

  return (
    <Container animate={false} className="cadastro-container">
      <form className="cadastro-form" onSubmit={handleSubmit} noValidate>
        <h3 className="form-label">Cadastre-se com seus dados.</h3>

        <div className="cadastro-linha">
          <div className="cadastro-col">{campo("CPF*", "documento", { placeholder: "xxx.xxx.xxx-xx", disabled: !!documento })}</div>
        </div>

        <div className="cadastro-linha">
          <div className="cadastro-col">{campo("Nome completo*", "nome", { placeholder: "Nome e sobrenome" })}</div>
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
          <div className="cadastro-col">{select("Gênero*", "genero", generos, "Selecione seu gênero")}</div>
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

        <div className="cadastro-linha cadastro-linha-2">
          <div className="cadastro-col">{campo("Senha*", "senha", { type: "password", placeholder: "*******" })}</div>
          <div className="cadastro-col">{campo("Confirme sua Senha*", "confirmarSenha", { type: "password", placeholder: "*******" })}</div>
        </div>

        <div className="cadastro-aceites">
          {/* Textos do Figma: o desktop e o mobile têm redações diferentes */}
          <Aceite name="regulamento" checked={values.regulamento} onChange={handleAceite} error={erroAceites.regulamento}>
            <span className="cadastro-so-desktop">Li e aceito e concordo com os termos do {linkRegulamento} e da plataforma promocional*</span>
            <span className="cadastro-so-mobile">Li e aceito e concordo com os termos do {linkRegulamento} da promoção;</span>
          </Aceite>

          <Aceite name="politica" checked={values.politica} onChange={handleAceite} error={erroAceites.politica}>
            <span className="cadastro-so-desktop">Li e aceito e concordo com os termos da {linkPolitica("LGPD")} e da plataforma promocional*</span>
            <span className="cadastro-so-mobile">
              Li e aceito e concordo com os termos da {linkPolitica("POLÍTICA DE PRIVACIDADE")} e {linkPolitica("LGPD")}
            </span>
          </Aceite>

          <Aceite name="mailing" checked={values.mailing} onChange={handleAceite}>
            Aceito receber comunicações e promoções da <strong>APAS</strong> e empresas aderentes por e-mail, SMS e WhatsApp
          </Aceite>
        </div>

        <div className="cadastro-botao">
          <Button type="submit" className="w-full" disabled={enviando || !aceitou}>
            {enviando ? <FaSpinner className="motion-safe:animate-spin h-4 w-4 mx-auto" aria-label="Carregando..." /> : "Cadastrar"}
          </Button>
        </div>
      </form>
    </Container>
  );
};
