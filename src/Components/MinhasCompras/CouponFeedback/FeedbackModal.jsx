import { useEffect, useRef, useState } from "react";
import { showFeedbackSwal } from "./FeedbackSwal";

// Variável de teste: descomente a linha abaixo para exibir a modal sempre,
// independente das circunstâncias (não grava cooldown/contador no localStorage).
// const FORCE_SHOW_FEEDBACK_MODAL = true;
const FORCE_SHOW_FEEDBACK_MODAL = false;

const FEEDBACK_WAITING_TIME_MS = 5000; // 5 segundos de permanência na página
const FEEDBACK_COOLDOWN_MS = 2 * 24 * 60 * 60 * 1000; // 2 dias ao fechar sem clicar em OK
const FEEDBACK_MAX_SHOWS = 3; // máximo de 3 exibições no total

const STORAGE_KEYS = {
  clicked: "feedbackClicked",
  lastShownAt: "feedbackLastShownAt",
  showCount: "feedbackShowCount",
};

const podeExibirPorHistorico = () => {
  if (localStorage.getItem(STORAGE_KEYS.clicked) === "true") return false;

  const showCount = Number(localStorage.getItem(STORAGE_KEYS.showCount) || 0);
  if (showCount >= FEEDBACK_MAX_SHOWS) return false;

  const lastShownAt = Number(localStorage.getItem(STORAGE_KEYS.lastShownAt) || 0);
  if (lastShownAt && Date.now() - lastShownAt < FEEDBACK_COOLDOWN_MS) {
    return false;
  }

  return true;
};

export const FeedbackModal = ({
  cuponsCount = 0,
  jogadasCount = 0,
  isLoading = false,
}) => {
  const [tempoAtingido, setTempoAtingido] = useState(FORCE_SHOW_FEEDBACK_MODAL);
  const exibiuNaSessaoRef = useRef(false);

  useEffect(() => {
    if (FORCE_SHOW_FEEDBACK_MODAL) return;
    const timer = setTimeout(() => {
      setTempoAtingido(true);
    }, FEEDBACK_WAITING_TIME_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (exibiuNaSessaoRef.current) return;

    const elegivel =
      FORCE_SHOW_FEEDBACK_MODAL ||
      (!isLoading &&
        tempoAtingido &&
        cuponsCount >= 1 &&
        jogadasCount >= 1 &&
        podeExibirPorHistorico());

    if (!elegivel) return;

    exibiuNaSessaoRef.current = true;

    if (!FORCE_SHOW_FEEDBACK_MODAL) {
      const atual = Number(localStorage.getItem(STORAGE_KEYS.showCount) || 0);
      localStorage.setItem(STORAGE_KEYS.showCount, String(atual + 1));
      localStorage.setItem(STORAGE_KEYS.lastShownAt, String(Date.now()));
    }

    showFeedbackSwal(() => {
      if (!FORCE_SHOW_FEEDBACK_MODAL) {
        localStorage.setItem(STORAGE_KEYS.clicked, "true");
      }
    });
  }, [cuponsCount, jogadasCount, isLoading, tempoAtingido]);

  return null;
};
