import { useMutation, useQueryClient } from "@tanstack/react-query";
import QrScanner from "qr-scanner";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { Button } from "../../Components/Button.jsx";
import { Input } from "../../Components/Form/Input.jsx";
import * as masks from "../../functions/form/masks";
import { validate } from "../../functions/form/validation";
import { SwalModal } from "../SwalModal.jsx";
import api from "../../services/api.js";
import Container from "../Container.jsx";

export const CupomForm = () => {
  const [chaveAcesso, setChaveAcesso] = useState("");
  const queryClient = useQueryClient();

  const createCouponMutation = useMutation({
    mutationFn: (codigo) => api.post("/coupon", { codigo }),
    onSuccess: () => {
      setChaveAcesso("");
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      SwalModal({
        icon: true,
        secondary: false,
        showCloseButton: false,
        allowOutsideClick: false,
        allowEscapeKey: false,
        children: (
          <h2 className="cadastro-modal-titulo">
            Cupom cadastrado com sucesso!
          </h2>
        ),
        button: (
          <Button
            fill="outline"
            color="secondary"
            icon
            className="w-full"
            onClick={() => window.location.assign("/minhas-compras/")}
          >
            Ver minhas compras
          </Button>
        ),
      });
    },
    onError: (err) => {
      console.error("Erro ao enviar:", err);
    },
  });

  const loadQR = async () => {
    Swal.fire({
      html: '<video width="100%" height="400px" id="videoElem"></video>',
      showCancelButton: true,
      cancelButtonColor: "primary",
      showConfirmButton: false,
      cancelButtonText: "Digitar Manualmente",
    })
      .then(() => {
        qrScanner.stop();
        Swal.close();
      })
      .then(() => {
        document.getElementById("chaveAcesso")?.focus();
      });

    const qrScanner = new QrScanner(
      videoElem,
      ({ data }) => {
        const codigo = data.split("|")[0].replace(/\D/g, "");
        setChaveAcesso(masks["chaveAcesso"](codigo));
        Swal.close();
        qrScanner.stop();
      },
      { highlightScanRegion: true }
    );

    qrScanner.start();
  };

  async function submitEvent(e) {
    e.preventDefault();
    const validacao = await validate("chaveAcesso", chaveAcesso);

    if (validacao !== true) {
      document.getElementById("chaveAcesso")?.focus();
      return;
    }

    const formData = chaveAcesso.replaceAll(" ", "");
    createCouponMutation.mutate(formData);
  }

  return (
    <Container
      secondary
      className="w-full max-w-[768px] px-4 py-6 md:p-8 gap-8"
    >
      <form
        onSubmit={submitEvent}
        className="flex flex-col gap-8 items-center justify-center w-full"
      >
        <p className="text-xl w-full text-center font-extrabold text-pri-highlight leading-none">
          Digite a chave de acesso em seu cupom
        </p>

        <div className="w-full">
          <Input
            name="chaveAcesso"
            type="text"
            label=""
            placeholder="XXXXX XXXXX XXXXX XXXXX XXXXX"
            onInput={(e) =>
              setChaveAcesso(masks["chaveAcesso"](e.target.value))
            }
            value={chaveAcesso}
            disabled={createCouponMutation.isPending}
          />
        </div>

        <Button
          type="submit"
          loading={createCouponMutation.isPending}
          className="max-w-[356px]"
        >
          CADASTRAR CUPOM
        </Button>

        <p className="font-paragraph text-base text-pri-text text-center w-full">
          Apenas pedidos maiores que{" "}
          <strong className="font-bold text-pri-highlight">R$10,00</strong>{" "}
          serão considerados para a promoção. Sua nota pode demorar até{" "}
          <strong className="font-bold text-pri-highlight">72h</strong> para ser
          efetivada após a realização do pedido.
        </p>
      </form>
    </Container>
  );
};
