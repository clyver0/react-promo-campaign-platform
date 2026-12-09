import { AiFillStar } from "react-icons/ai";
import { Button } from "../../Button";
import { SwalModal } from "../../SwalModal";

const FEEDBACK_FORM_URL = "https://forms.cloud.microsoft/r/HqjNHut6KR";

export const showFeedbackSwal = (onConfirm) => {
  return SwalModal({
    icon: false,
    secondary: false,
    showCloseButton: true,
    allowOutsideClick: true,
    allowEscapeKey: true,
    containerClass: "feedback-modal-container",
    children: (
      <>
        <AiFillStar className="feedback-modal-estrela" aria-hidden="true" />
        <h2 className="feedback-modal-titulo">
          Avalie sua experiência na promoção!
        </h2>
        <p className="feedback-modal-texto">
          Seu feedback vai nos ajudar a trazer uma experiência cada vez melhor!
          Dura menos de 2 minutos!
        </p>
      </>
    ),
    button: (
      <Button
        fill="solid"
        color="secondary"
        icon
        className="w-full"
        onClick={() => {
          onConfirm?.();
          window.open(FEEDBACK_FORM_URL, "_blank", "noopener,noreferrer");
        }}
      >
        AVALIAR
      </Button>
    ),
  });
};
