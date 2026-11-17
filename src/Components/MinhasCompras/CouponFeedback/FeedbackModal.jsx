import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { showFeedbackSwal } from "./FeedbackSwal";

export const FeedbackModal = () => {
  //  Probabilidade de acontecer;
  const feedbackProb = 0.5;
  // Tempo de espera em ms
  const feedbackWaitingTime = 5000;
  const [feedbackTimePassed, setFeedbackTimePassed] = useState(false);
  const saveLocalModal = (str, v, close = false) => {
    localStorage.setItem(str, v);
    close && Swal.close();
  };
  const getLocalModal = (str) => {
    return localStorage.getItem(str);
  };

  const feedbackProbOn = Math.random() < feedbackProb;

  const feedbackTodayDate = new Date().toLocaleDateString("pt-BR");
  const feedbackLastDayShowed = getLocalModal("feedbackLastDayShowed");
  const feedbackIsTodayEqualLastTime =
    feedbackTodayDate === feedbackLastDayShowed;

  const setFeedbackClicked = () =>
    saveLocalModal("feedbackClicked", true, true);
  const feedbackClicked = localStorage.getItem("feedbackClicked");

  useEffect(() => {
    const timer = setTimeout(() => {
      setFeedbackTimePassed(true);
    }, feedbackWaitingTime);
    return () => clearTimeout(timer);
  }, []);

  const alertWillPop =
    // X chance de de aparecer
    feedbackProbOn &&
    // Se clicar no link uma vez, não aparece mais
    !feedbackClicked &&
    // Se já apareceu hoje, não aparece mais
    !feedbackIsTodayEqualLastTime &&
    // Só aparece depois do tempo de espera
    feedbackTimePassed;

  useEffect(() => {
    if (!alertWillPop) return;
    saveLocalModal("feedbackLastDayShowed", feedbackTodayDate);
    showFeedbackSwal(setFeedbackClicked);
  }, [alertWillPop]);
};
