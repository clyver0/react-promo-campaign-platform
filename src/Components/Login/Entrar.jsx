import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { form } from "../../../src/config/forms/formEntrar"
import api from "../../../src/services/api"
import { validate } from "../../functions/form/validation"
import { SwalModal } from "../SwalModal"
import { Form } from "../Form/Form"
import { Subtitle } from "../Subtitle"
import { Title } from "../Title"
import { color } from "motion"
import { useSiteInfo } from "../../data/siteInfo"

export const Entrar = ({ documento = "" }) => {
  const [formData, setFormData] = useState({})
  const navigate = useNavigate()
  const {campaignName, sac} = useSiteInfo()

  useEffect(() => {
    form[0].value = documento
    setFormData(form)
  }, [])

  async function handleSubmit(formData) {
    await api
      .post(`/login`, formData)
      .then((data) => {
        if (data.cadastrado === false) {
          localStorage.setItem("documento", formData.numero_documento)
          navigate("/cadastrar/")
          return true
        }

        localStorage.setItem("token", data.token)
        window.location.href = "/minhas-compras/"
      })
      .catch((error) => console.error("Erro:", error))
  }

  async function recovery() {
    const validacao = await validate(
      "documentoEntrar",
      document.getElementById("documentoEntrar").value,
    )

    if (validacao !== true) {
      document.getElementById("documentoEntrar").focus()
      document.getElementById("documentoEntrar").blur()

      return
    }
    const button = document.querySelectorAll("button[type=button]")[1]
    const buttonText = button.innerHTML

    button.disabled = true
    button.innerHTML = `<img class="motion-safe:animate-spin h-4 w-4 mx-auto" src="/images/base/icon-loading.svg" alt="Carregando..." />`
    api
      .post(`/recovery`, {
        numero_documento: document
          .getElementById("documentoEntrar")
          .value.replace(/[^0-9]/gi, ""),
      })
      .then((data) => {
        SwalModal({
          // title: "Recuperação de Senha",
          children: (
            <div className="flex flex-col items-center text-center gap-6 p-4">
              <h2 className="font-bold uppercase text-white text-2xl">
                Recuperação de Senha
              </h2>

              <p className="text-pri-highlight">
                Enviamos um e-mail para{" "}
                <strong>{data}</strong>,
                <br />
                contendo instruções para cadastrar uma nova senha de acesso.

                <br />
                <br />

                Caso não encontre o nosso e-mail na caixa de entrada,
                verifique a pasta de "Lixo eletrônico" e "SPAM".

                <br />
                <br />

                Caso não localize o e-mail, entre em contato através do{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={sac.whatsappLink}
                  className="underline font-bold"
                >
                  WhatsApp: {sac.whatsapp}
                </a>
              </p>
            </div>
          ),
        })
        // .then(() => (window.location.href = "/login/"))

        return
      })
      .catch((error) => console.error("Erro:", error.message))
      .finally(() => {
        button.innerHTML = buttonText
        button.disabled = false
      })
  }

  

  const button = [
    {
      title: "Entrar",
      icon: true
    },
    {
      title: "Esqueci a senha",

      onClick: recovery,
      type: "button",
      fill: "transparent",
      color: "secondary"

    },
    

  ]

  return (
    <main className='main-internas'>
      <Title className={'h-20'} titleImg={"/images/titles/entrar.webp"} alt={'Entrar'} />


      {Object.keys(formData).length > 0 && (
        <Form label={'Digite sua senha cadastrada na promoção para entrar.'} data={formData} handleSubmit={handleSubmit} button={button} />
      )}


    </main>
  )
}
