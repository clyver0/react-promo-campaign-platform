import { useState, useEffect, useRef } from "react"
import Swal from "sweetalert2"
import "../../../CSS/games/gol.css"

export const Gol = ({ handleGamificacao, chances }) => {
  const [disabled, setDisabled] = useState(false)
  const [animation, setAnimation] = useState("")
  const [targetSelecionado, setTargetSelecionado] = useState(null)
  const [chancesRestantes, setChancesRestantes] = useState(Number(chances))
  const [isLoading, setIsLoading] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)

  const resultRef = useRef(null)
  const nextAnimationRef = useRef(null)
  const animationTimeoutRef = useRef(null)

  const [isAnimating, setIsAnimating] = useState(false)

  const chuteRef = useRef(null)
  const fundoRef = useRef(null)
  const ganhouRef = useRef(null)
  const perdeuRef = useRef(null)

  const fundoAudio = "/gameficacao/gol/media/fundo.mp3"
  const chuteAudio = "/gameficacao/gol/media/chute.mp3"
  const ganhouAudio = "/gameficacao/gol/media/ganhou.mp3"
  const perdeuAudio = "/gameficacao/gol/media/perdeu.mp3"

  const ANIMATIONS = {
    1: { true: "/gameficacao/gol/img/1g.gif", false: "/gameficacao/gol/img/1d.gif" },
    2: { true: "/gameficacao/gol/img/2g.gif", false: "/gameficacao/gol/img/2d.gif" },
    3: { true: "/gameficacao/gol/img/3g.gif", false: "/gameficacao/gol/img/3d.gif" },
    4: { true: "/gameficacao/gol/img/4g.gif", false: "/gameficacao/gol/img/4d.gif" },
    5: { true: "/gameficacao/gol/img/5g.gif", false: "/gameficacao/gol/img/5d.gif" },
    6: { true: "/gameficacao/gol/img/6g.gif", false: "/gameficacao/gol/img/6d.gif" },
    7: { true: "/gameficacao/gol/img/7g.gif", false: "/gameficacao/gol/img/7d.gif" }
  }

  const playAudio = (ref) => {
    if (ref.current) {
      ref.current.currentTime = 0
      ref.current.play().catch(() => { })
    }
  }

  const startBackgroundAudio = () => {
    if (!audioStarted && fundoRef.current) {
      fundoRef.current.muted = false
      fundoRef.current.volume = 0.3
      fundoRef.current.play().catch(() => { })
      setAudioStarted(true)
    }
  }

  // inicialização
  useEffect(() => {
    const chancesNumber = Number(chances)
    setChancesRestantes(chancesNumber)

    setAnimation(
      chancesNumber > 0
        ? "/gameficacao/gol/img/aguardando.gif"
        : "/gameficacao/gol/img/sem_chances.gif"
    )
  }, [chances])

  // troca segura de animação
  useEffect(() => {
    if (!nextAnimationRef.current) return

    setAnimation(nextAnimationRef.current)
    nextAnimationRef.current = null
  }, [nextAnimationRef.current])

  // 🔥 controle do "fim da animação"
  useEffect(() => {
    if (!animation) return

    setIsAnimating(true)

    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current)
    }

    // ⏱️ ajuste conforme duração real do GIF
    animationTimeoutRef.current = setTimeout(() => {
      setIsAnimating(false)
      handleAnimationEnd()
    }, 3000)

    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current)
      }
    }
  }, [animation])

  // 🎯 final da animação (substitui handleVideoEnd)
  const handleAnimationEnd = () => {


    const data = resultRef.current
    if (!data) return

    Swal.fire({
      html: `<img onclick="document.getElementsByClassName('swal2-close')[0].click()" 
        class='cursor-pointer'
        src='data:image/png;base64,${data.modal}'/>`,
      background: "#EC008C00",
      customClass: {
        htmlContainer: "!flex items-center justify-center",
      },
      showCloseButton: true,
      showConfirmButton: false,
    })

    if (Number(data.chances_disponiveis) > 0) {
      nextAnimationRef.current = "/gameficacao/gol/img/aguardando.gif"
      setTargetSelecionado(null)
      setDisabled(false)
      fundoRef.current.volume = 0.3
    } else {
      nextAnimationRef.current = "/gameficacao/gol/img/sem_chances.gif"
    }

    resultRef.current = null
  }

  async function chute(lado) {


    if (disabled || isLoading || chancesRestantes === 0 || isAnimating) {

      return
    }

    startBackgroundAudio()


    setDisabled(true)
    setTargetSelecionado(lado)
    setIsLoading(true)

    try {

      const data = await handleGamificacao()

      setIsLoading(false)

      if (!data) {
        setDisabled(false)
        return
      }

      resultRef.current = data

      const ganhou = data.premio !== false && data.premio !== null
      const gif = ANIMATIONS[lado][ganhou]

      if (ganhou) {
        playAudio(chuteRef)
        playAudio(ganhouRef)
      } else {
        playAudio(chuteRef)
        playAudio(perdeuRef)
      }

      nextAnimationRef.current = gif
      setChancesRestantes(Number(data.chances_disponiveis))

    } catch (err) {
      console.error("❌ erro na API:", err)
      setDisabled(false)
      setIsLoading(false)
    }
  }

  // pré-carregar GIFs
  useEffect(() => {
    Object.values(ANIMATIONS).forEach((lado) => {
      Object.values(lado).forEach((src) => {
        const img = new Image()
        img.src = src
      })
    })
  }, [])

  return (
    <div className="campo-gol relative">

      <audio ref={fundoRef} src={fundoAudio} loop />
      <audio ref={chuteRef} src={chuteAudio} />
      <audio ref={ganhouRef} src={ganhouAudio} />
      <audio ref={perdeuRef} src={perdeuAudio} />

      {/* GIF */}
      <img
        key={animation}
        src={animation}
        alt="animação"
        style={{ display: animation ? "block" : "none" }}
      />

      {/* LOADING */}
      {isLoading && (
        <div className="mensagem-loading absolute font-title text-amber-100 text-shadow-amber-600 text-xl animate-pulse top-[65%]">
          Preparando para chutar...
        </div>
      )}

      {/* TARGETS */}
      {Number(chancesRestantes) > 0 && !isLoading &&
        [1, 2, 3, 4, 5, 6, 7].map((lado) => {
          if (targetSelecionado && targetSelecionado !== lado) return null

          return (
            <img
              key={lado}
              src="/gameficacao/gol/img/target.gif"
              className={`alvo alvo-${lado}`}
              onClick={() => chute(lado)}
            />
          )
        })
      }

    </div>
  )
}