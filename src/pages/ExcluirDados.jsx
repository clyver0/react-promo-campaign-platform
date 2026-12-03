import Container from "../Components/Container";
import api from '../../src/services/api.js'
import { Button } from '../Components/Button.jsx'
import { Title } from '../Components/Title.jsx'
import { triggerSwal } from '../functions/swal.js'
import { AiFillWarning } from "react-icons/ai";

export const ExcluirDados = () => {
  async function handleDelete(e) {
    e.preventDefault()
    api
      .delete('/user')
      .then(() => {
        localStorage.removeItem("token")


        triggerSwal({
          icon: "success",
          content: (
            <div className="flex flex-col items-center text-center gap-4 p-4">
              <h2 className="font-bold uppercase text-pri-900 text-2xl">
                Cadastro pessoal excluído com sucesso!
              </h2>
            </div>
          ),
        }).then(
          () => (window.location.href = '/'),
        )
      })
      .catch((error) => console.error('Erro:', error.message))
  }

  return (
    <main
      id='excluir-senha'
      className={`main-internas`}
    >


      <Title titleImg={"/images/titles/excluir-dados.webp"} alt={'Excluir Dados'} className="title-excluir-dados" />

      <Container secondary>
        <form
          onSubmit={handleDelete}
          className=' flex flex-col gap-4 justify-center items-center'
        >
          <AiFillWarning className="w-16 h-auto aspect-square text-red-500"/>
          <h2 className='mb-4 uppercase font-title text-3xl text-sec-highlight text-acc-700 '>
            Atenção:
          </h2>
          <p className='text-left '>
            Ao prosseguir você aceitará que o pedido de exclusão importará na cessação do tratamento dos seus dados para os fins de participação nessa promoção, bem como na invalidação dos números da sorte eventualmente a você atribuídos, <strong className="text-lg font-title text-sec-highlight"> não podendo ser requeridos de volta, em hipótese alguma. </strong> Seus dados serão mantidos no banco de dados para fins de cumprimento de obrigação legal perante à SPA (Secretaria de Prêmios e Apostas).
          </p>
        
          <div className='flex flex-col  items-center justify-between w-full gap-4'>
            <Button
              link='/meus-dados/'
              icon={true}
              color="secondary"
            >Manter meus dados</Button>
            <Button fill="transparent" className="text-sm hover:translate-y-0" color="secondary" onClick={handleDelete} >Excluir meus dados</Button>
          </div>
        </form>
      </Container>

    </main>
  )
}
