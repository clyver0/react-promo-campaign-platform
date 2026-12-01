import { Duvidas } from "./Components/home/Duvidas.jsx";
import { AlterarSenha } from "./pages/AlterarSenha.jsx";
import { Cadastrar } from "./pages/Cadastrar.jsx";
import { CadastrarCupons } from "./pages/CadastrarCupons.jsx";
import { ExcluirDados } from "./pages/ExcluirDados.jsx";
import { Gameficacao } from "./pages/Gameficacao.jsx";
import { Homepage } from "./pages/home/Homepage";
import { Login } from "./pages/Login.jsx";
import { MinhasCompras } from "./pages/MinhasCompras.jsx";
import { MeusDados } from "./pages/MeusDados.jsx";
import { MeusPremios } from "./pages/MeusPremios.jsx";
import { RecuperarSenha } from "./pages/RecuperarSenha.jsx";
import { PreCadastro } from "./pages/PreCadastro.jsx";
import { Ganhadores } from "./pages/Ganhadores.jsx";
import { ProdutosParticipantes } from "./pages/ProdutosParticipantes.jsx";
import { RedesParticipantes } from "./pages/RedesParticipantes.jsx";
import { MinhasMetas } from "./pages/MinhasMetas.jsx";

export const routeLinks = [
  {
    name: "Início",
    path: "/",
    element: <Homepage />,
  },

  {
    name: "Login",
    path: "/login/",
    element: <Login />,
  },
  {
    name: "Cadastrar",
    path: "/cadastrar/",
    element: <Cadastrar />,
  },
  {
    name: "Pré-Cadastro",
    path: "/precadastro/",
    element: <PreCadastro />,
  },

  // {
  //   name: "Cadastrar Cupons",
  //   path: "/cadastrar-cupons/",
  //   element: <CadastrarCupons />,
  //   menu: "logged",
  // },
  {
    name: "Minhas Compras",
    path: "/minhas-compras/",
    element: <MinhasCompras />,
    menu: "logged",
  },
  {
    name: "Minhas Metas",
    path: "/minhas-metas/",
    element: <MinhasMetas />,
    menu: "logged",
  },
  {
    name: "Alterar Senha",
    path: "/alterar-senha/",
    element: <AlterarSenha />,
    menu: "logged",
  },
  {
    name: "Meus Dados",
    path: "/meus-dados/",
    element: <MeusDados />,
    menu: "logged",
  },
  {
    name: "Meus Prêmios",
    path: "/meus-premios/",
    element: <MeusPremios />,
    menu: "logged",
  },
  {
    name: "Baú Premiado",
    path: "/game/",
    element: <Gameficacao />,
    menu: "logged",
  },
  {
    name: "Recuperar Senha",
    path: "/recuperar-senha/:token/",
    element: <RecuperarSenha />,
  },
  {
    path: "/excluir-dados/",
    element: <ExcluirDados />,
  },

  {
    name: "Ganhadores",
    path: "/ganhadores/",
    element: <Ganhadores />,
  },
  {
    name: "Como Participar",
    path: "/#como-participar",
    menu: "public",
    home: true,
  },

  {
    name: "Prêmios",
    path: "/#premios",
    menu: "public",
  },

  {
    name: "Produtos Participantes",
    path: "/produtos-participantes/",
    element: <ProdutosParticipantes />,
    menu: "public",
  },

  {
    name: "Redes Participantes",
    path: "/redes-participantes/",
    element: <RedesParticipantes />,
    menu: "public",
  },
  {
    name: "Dúvidas",
    path: "/duvidas/",
    element: <Duvidas />,
    menu: "public",
  },
  {
    name: "Ganhadores",
    path: "/ganhadores/",
    menu: "public",
  },

  // {
  //   name: "Marcas Participantes",
  //   path: "/#marcas-participantes",
  //   home: true,
  // },
];
