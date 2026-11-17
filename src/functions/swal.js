import Swal from "sweetalert2";
import { createRoot } from "react-dom/client";

export async function triggerSwal({
  title = "",
  text = "",
  icon = "success",
  html = "",
  content = null,
}) {
  let root = null;

  await Swal.fire({
    icon,
    title,
    text,

    html: content
      ? '<div id="swal-react-content"></div>'
      : html,

    showCloseButton: true,
    showConfirmButton: false,

    customClass: {
      popup: "custom-swal-popup",
      closeButton: "custom-swal-close",
    },

    didOpen: (popup) => {
      if (!content) return;

      const container = popup.querySelector("#swal-react-content");

      if (!container) return;

      root = createRoot(container);
      root.render(content);
    },

    willClose: () => {
      root?.unmount();
      root = null;
    },
  });

  return true;
}