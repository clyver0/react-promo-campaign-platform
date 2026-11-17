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

  const videoRef = useRef(null)
  const resultRef = useRef(null)

  // 🔥 controle crítico
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const nextAnimationRef = useRef(null)

  const chuteRef = useRef(null)
  const fundoRef = useRef(null)
  const ganhouRef = useRef(null)
  const perdeuRef = useRef(null)

  const fundoAudio = "/gameficacao/gol/media/fundo.mp3"
  const chuteAudio = "/gameficacao/gol/media/chute.mp3"
  const ganhouAudio = "/gameficacao/gol/media/ganhou.mp3"
  const perdeuAudio = "/gameficacao/gol/media/perdeu.mp3"

  const ANIMATIONS = {
    1: { true: "/gameficacao/gol/img/1g.mp4", false: "/gameficacao/gol/img/1d.mp4" },
    2: { true: "/gameficacao/gol/img/2g.mp4", false: "/gameficacao/gol/img/2d.mp4" },
    3: { true: "/gameficacao/gol/img/3g.mp4", false: "/gameficacao/gol/img/3d.mp4" },
    4: { true: "/gameficacao/gol/img/4g.mp4", false: "/gameficacao/gol/img/4d.mp4" },
    5: { true: "/gameficacao/gol/img/5g.mp4", false: "/gameficacao/gol/img/5d.mp4" },
    6: { true: "/gameficacao/gol/img/6g.mp4", false: "/gameficacao/gol/img/6d.mp4" },
    7: { true: "/gameficacao/gol/img/7g.mp4", false: "/gameficacao/gol/img/7d.mp4" }
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)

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
        ? "/gameficacao/gol/img/aguardando.mp4"
        : "/gameficacao/gol/img/sem_chances.mp4"
    )
  }, [chances])

  // 🔥 aplica troca de vídeo com segurança
  useEffect(() => {
    if (!nextAnimationRef.current) return

    setAnimation(nextAnimationRef.current)
    nextAnimationRef.current = null
  }, [nextAnimationRef.current])

  // 🎯 final do vídeo
  const handleVideoEnd = () => {


    setIsVideoPlaying(false)

    const data = resultRef.current
    if (!data) {
      return
    }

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
      nextAnimationRef.current = "/gameficacao/gol/img/aguardando.mp4"
      setTargetSelecionado(null)
      setDisabled(false)
      fundoRef.current.volume = 0.3
    } else {
      nextAnimationRef.current = "/gameficacao/gol/img/sem_chances.mp4"
    }

    resultRef.current = null
  }



  useEffect(() => {
    if (!videoRef.current || !animation) return

    setIsVideoPlaying(true)
    videoRef.current.load()
    const playPromise = videoRef.current.play()
    if (playPromise !== undefined) {
      playPromise.catch((err) => {


      })
    }
  }, [animation])

  const handleVideoReady = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { })
    }
  }

  async function chute(lado) {


    if (disabled || isLoading || chancesRestantes === 0 || isVideoPlaying) {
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
      const video = ANIMATIONS[lado][ganhou]

      nextAnimationRef.current = video
      setChancesRestantes(Number(data.chances_disponiveis))

    } catch (err) {
      setDisabled(false)
      setIsLoading(false)
    }
  }

  return (
    <div className="campo-gol relative">

      <audio ref={fundoRef} src={fundoAudio} loop />
      <audio ref={chuteRef} src={chuteAudio} />
      <audio ref={ganhouRef} src={ganhouAudio} />
      <audio ref={perdeuRef} src={perdeuAudio} />

      {/* VIDEO */}
      <video
        key={animation}
        ref={videoRef}
        src={animation}
        className="campo-img"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedData={handleVideoReady}
        onEnded={handleVideoEnd}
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