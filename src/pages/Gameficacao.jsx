import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Title } from "../Components/Title.jsx";
import api from "../services/api.js";
import { BalaoPremiado } from "../Components/Games/BalaoPremiado/BalaoPremiado.jsx";
import { Loading } from "../Components/Loading.jsx";
import { triggerSwal } from "../functions/swal.js";
import Container from "../Components/Container.jsx";
import { SwalModal } from "../Components/SwalModal.jsx";
import { useNavigate } from "react-router-dom";
import { Button } from "../Components/Button.jsx";

export const Gameficacao = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const { data: chances = 0, isLoading } = useQuery({
    queryKey: ["game"],
    queryFn: async () => {
      const response = await api.get("/game");

      return Number(response.chances_disponiveis);
    },
  });

  const { mutateAsync: playGame } = useMutation({
    mutationFn: async () => {
      const response = await api.post("/game");

      return response;
    },

    onSuccess: (data) => {
      queryClient.setQueryData(["game"], Number(data.chances_disponiveis));
      queryClient.invalidateQueries({ queryKey: ["awards"] });
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
    },

    onError: (error) => {
      SwalModal({
        children: (
          <div className="flex flex-col items-center  text-center gap-4 p-4">
            <h2 className="font-bold uppercase text-orange-500 font-title text-3xl">
              Atenção!
            </h2>

            <p className="">Entre em contato com o SAC</p>

            <p className="">{error}</p>

            <Button
              type="button"
              icon
              onClick={() => navigate("/minhas-compras/")}
            >
              Ver Cupons
            </Button>

            {/* <Button link="/minhas-compras/" icon>
                  Ver Cupons
                </Button> */}
          </div>
        ),
        secondary: false,
      }).then(() => window.location.reload());
    },
  });

  const handleGamificacao = async () => {
    if (chances === 0) return null;

    try {
      const chancesDisponiveis = await playGame();

      return chancesDisponiveis;
    } catch (error) {
      return null;
    }
  };

  return (
    <section className=" main-internas pb-0 relative!">
      <Title
        titleImg="/images/titles/game.webp"
        alt="Achou, Ganhou!"
        className="title-game"
        color="secondary"
      />

      <Container className="flex flex-col items-center justify-center gap-6 ">
        <h3 className=" wiggle  text-center text-lg md:text-2xl font-title justify-center items-center flex gap-2  font-black">
          Você tem{" "}
          <span className="text-4xl md:text-5xl items-center justify-center mx-auto w-fit flex text-center text-pri-highlight drop-shadow-sm -mt-3">
            {isLoading ? (
              <Loading className="w-fit" classNameIcon="!text-pri-highlight" />
            ) : (
              chances
            )}
          </span>{" "}
          Chances
        </h3>

        <p className="text-lg font-paragraph">
          Clique em uma das caixinhas e descubra se você ganhou{" "}
          <span className="font-title text-pri-highlight">
            R$200 em vale-compras!
          </span>
        </p>
      </Container>

      <article className="flex flex-col w-full justify-center items-center gap-10 md:gap-0 max-w-7xl relative">
        <div className="flex flex-col md:flex-row justify-center items-center mx-auto gap-4 w-full">
          <div className="max-w-212.5 -mt-6">
            <BalaoPremiado
              chances={chances}
              handleGamificacao={handleGamificacao}
              isLoading={isLoading}
            />
          </div>
        </div>
      </article>
    </section>
  );
};
