import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { cloneElement, isValidElement } from "react";
import Container from "./Container";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
export const SwalModal = async ({
  children,
  button = null,
  icon = false,
  iconClass = "text-sec-highlight",
  containerClass,
  showConfirmButton = false,
  showCloseButton = true,
  secondary = true,
  ...rest
} = {}) => {
  const MySwal = withReactContent(Swal);
  const modalButton = isValidElement(button)
    ? cloneElement(button, {
        onClick: (event) => {
          MySwal.close();
          button.props.onClick?.(event);
        },
      })
    : button;

  const content = (
    <div
      style={{
        width: "100%",
        maxWidth: "720px",
        display: "flex",
        justifyContent: "center",
        overflow: "visible",
      }}
    >
      <Container
        secondary={secondary}
        className={` !max-w-lg  ${secondary ? "text-sec-text bg-pri-main" : "bg-pri-main drop-shadow-lg text-pri-text"}  ${containerClass}`}
      >
        {icon && <IoCheckmarkDoneCircleSharp className={`text-6xl ${iconClass}`} />}
        {children}
        {modalButton}
      </Container>
    </div>
  );

  return MySwal.fire({
    html: content,
    showConfirmButton,
    showCloseButton,
    width: "auto",
    padding: 0,
    background: "transparent",
    backdrop: "transparent",
    customClass: {
      popup: "",
      closeButton: "text-sec-text",
    },
    didOpen: (popup) => {
      popup.style.background = "transparent";
      popup.style.overflow = "visible";

      const htmlContainer = popup.querySelector(".swal2-html-container");
      if (htmlContainer) {
        htmlContainer.style.overflow = "visible";
        htmlContainer.style.padding = "0";
        htmlContainer.style.margin = "0";
        htmlContainer.style.maxWidth = "720px";
      }
    },
    ...rest,
  });
};
