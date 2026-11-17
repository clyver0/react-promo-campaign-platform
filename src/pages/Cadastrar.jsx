import React, { useEffect, useState } from 'react'
import api from '../../src/services/api'
import { Form } from '../Components/Form/Form'
import { Title } from '../Components/Title'
import { form } from '../config/forms/formCadastro'

export const Cadastrar = () => {
  const [formData, setFormData] = useState({})

  useEffect(() => {
    if (localStorage.getItem('user')) {
      const user = JSON.parse(localStorage.getItem('user'))
      for (const iterator of form) {
        iterator.value =
          typeof user[iterator.name] == 'string' ? user[iterator.name] : ''
      }

      // form[2].value = formatDate(user.dt_nascimento)
      // form[3].value = user.sexo
      // form[4].value = user.cependereco.padStart(8, '0')
      // form[7].value = user.numero_endereco
      form[13].value = user.email
      form[18].value = user.receberMensagens == '1' ? true : false
    }
    form[0].value = localStorage.getItem('documento')
    setFormData(form)
  }, [])

  async function handleSubmit(formData) {
    delete formData.confirma_email
    delete formData.confirmar_senha_acesso
    // formData.complemento == '' && delete formData.complemento
    // formData.telefone = formData.telefone.replace(/[^\d]/g, '')

    // formData.dt_nascimento = `${formData.dt_nascimento.slice(
    //   6,
    //   10,
    // )}-${formData.dt_nascimento.slice(3, 5)}-${formData.dt_nascimento.slice(
    //   0,
    //   2,
    // )}`

    await api
      .post('/user', formData)
      .then((data) => {
        localStorage.setItem('token', data.token)
        window.location.href = '/minhas-compras/'
      })
      .catch((error) => console.error('Erro:', error))
  }

  return (
    <>
      <main

        className={`main-internas`}
      >
        <Title titleImg={"/images/titles/cadastrar.webp"} alt={'Cadastrar'} />

        <div className='items-center justify-center flex w-full '>
          {Object.keys(formData).length > 0 && (
            <Form
              label={'Digite seus dados abaixo para participar da promoção.'}
              data={formData}
              handleSubmit={handleSubmit}
              button={[{ title: 'Avançar', className: 'w-full', icon: true }]}
            />
          )}
        </div>
      </main>
    </>
  )
}
