import { useEffect, useRef, useState } from 'react'
import '../../../CSS/games/balao-premiado.css'
import { Button } from '../../Button'
import Swal from 'sweetalert2'
import { useGame } from '../../../hooks/useGame'

export const CaixaPremiada = ({ handleGamificacao, chances }) => {
  const { gameIniciado, gameFinalizado } = useGame();
  const firstRender = useRef(true);

  const [disabled, setDisabled] = useState(false);

  const [src, setSrc] = useState(
    '/gameficacao/presente/presente_fechado.png'
  )

  useEffect(() => {
    if (chances > 0 && firstRender.current) {
      firstRender.current = false

      setSrc('/gameficacao/presente/presente.gif')
    }
  }, [chances])

  async function handleClick() {
    setDisabled(true)

    const data = await handleGamificacao()

    if (!data) {
      setDisabled(false)
      return
    }

    // MUDA PARA O PRESENTE ABERTO
    setSrc('/gameficacao/presente/presente_aberto.gif')

    setTimeout(() => {
      Swal.fire({
        html: `
          <img
            onclick="document.getElementsByClassName('swal2-close')[0].click()"
            class="cursor-pointer"
            src="data:image/png;base64,${data.modal}"
          />
        `,
        background: '#EC008C00',
        customClass: {
          htmlContainer: '!flex items-center justify-center',
        },
        showCloseButton: true,
        showConfirmButton: false,
      })

      setSrc(
        Number(data.chances_disponiveis) > 0
          ? '/gameficacao/presente/presente.gif'
          : '/gameficacao/presente/presente_fechado.png'
      )

      setDisabled(false)
    }, 6000)
  }

  return (
    <div className='flex flex-col items-center justify-center'>

      <img
        src='/gameficacao/presente/presente_aberto.gif'
        className='hidden'
        alt=''
      />

      <img
        src='/gameficacao/presente/presente.gif'
        className='hidden'
        alt=''
      />

      <img
        src={src}
        alt='Presente'
      />
      {gameIniciado && !gameFinalizado ? (
        <Button
          icon={true}
          color='secondary'
          onClick={handleClick}
          disabled={disabled || chances === 0}
          className='-mt-4 md:-mt-12'
        >
          {disabled ? 'Abrindo...' : 'Abrir Caixa'}
        </Button>
      ) : ("")}


    </div>
  )
}