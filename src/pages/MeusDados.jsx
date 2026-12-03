import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import api from "../services/api";
import { Title } from "../Components/Title";
import { Loading } from "../Components/Loading";
import { MeusDadosForm } from "../Components/MeusDados/MeusDadosForm";
import { Animation } from "../data/Animation";

// Cascata: título (0, no próprio Title) → formulário (0,2) → mensagem de erro (0,2, quando houver).
// Bloco alto: com scale(0) o centro fica abaixo da tela e o whileInView nunca dispara → anima ao montar
const { whileInView, viewport, ...inicio } = Animation(0.2);
const entradaFormulario = { ...inicio, animate: whileInView };
const entradaErro = Animation(0.2);

export const MeusDados = () => {
  // ?db: cadastro atual do banco (o payload do token fica velho depois de alterar). Sem token: 401 → /login/ (api.js)
  const { data: user, isLoading, isError, refetch, dataUpdatedAt } = useQuery({
    queryKey: ["user", "db"],
    queryFn: () => api.get("/user", { params: { db: 1 } }),
    refetchOnWindowFocus: false,
  });

  return (
    <main className="main-internas meus-dados-page">
      <Title titleImg="/images/titles/meus-dados.webp" alt="Meus Dados" className="title-meus-dados" />

      {isLoading && <Loading />}

      {isError && (
        <motion.p className="meus-dados-erro" role="alert" {...entradaErro}>
          Não foi possível carregar seus dados.{" "}
          <button type="button" onClick={() => refetch()}>
            Tentar novamente
          </button>
        </motion.p>
      )}

      {user && (
        <motion.div className="w-full flex justify-center" {...entradaFormulario}>
          {/* key: remonta o formulário com os dados novos depois de alterar */}
          <MeusDadosForm key={dataUpdatedAt} user={user} onAtualizado={() => refetch()} />
        </motion.div>
      )}
    </main>
  );
};
