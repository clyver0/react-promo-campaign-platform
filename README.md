# Promoção Marcas Campeãs — Frontend React (Versão Portfólio)

> **Live Demo:** https://react-promo-campaign-platform.vercel.app/  
> **Modo Portfólio Interativo:** esta versão pública funciona **100% no navegador sem banco de dados externo**, mantendo intacta toda a arquitetura real de integração **REST + Axios + TanStack React Query**.

---

## Sobre o Projeto

Aplicação web promocional responsiva (Desktop e Mobile) desenvolvida em **React 19 + Vite + Tailwind CSS v4**, com fluxo completo de campanha promocional:

- **Home institucional**: Hero, Como Participar, Prêmios, Marcas Participantes, Produtos Aceleradores e Vídeo.
- **Autenticação & Cadastro**: verificação de CPF, login, cadastro de participante, recuperação e alteração de senha.
- **Área do Participante (autenticada)**:
  - **Minhas Compras (`/minhas-compras/`)**: listagem de notas fiscais cadastradas, saldo, números da sorte e produtos aceleradores.
  - **Cadastrar Compra (`/cadastrar-compra/`)**: envio de nova chave de acesso (inclui leitor de QR Code), gerando novo cupom e chances de gamificação.
  - **Gamificação (`/game/`)**: jogo interativo com saldo de chances em tempo real e premiação instantânea.
  - **Meus Prêmios (`/meus-premios/`)**: carrossel de prêmios conquistados e prêmios disponíveis.
  - **Meus Dados (`/meus-dados/`)**: edição e exclusão de cadastro.
- **Consulta Pública**: Redes/Lojas Participantes, Produtos Participantes (com busca e filtro), Ganhadores e Dúvidas/FAQ + SAC.

---

## Arquitetura REST + Modo Demo (Sem Banco de Dados)

Um dos diferenciais desta versão de portfólio é que **nenhum componente ou hook foi reescrito para dados estáticos**:

```text
Componentes React
   └── @tanstack/react-query (useQuery / useMutation / cache / loading / error)
          └── src/services/api.js (Axios + Interceptors)
                 ├── VITE_DEMO_MODE=false ──► API REST Real (VITE_API_URL)
                 └── VITE_DEMO_MODE=true  ──► src/mocks/demoAdapter.js ──► localStorage
```

- Quando `VITE_DEMO_MODE=true`, um **Axios Custom Adapter** (`src/mocks/demoAdapter.js`) intercepta as requisições REST (`/campaign`, `/login`, `/user`, `/coupon`, `/award`, `/game`, `/winner`, `/products`, `/branches`, `/faq`, `/sac`), simula latência de rede (~240ms) e persiste todas as alterações no `localStorage`.
- Ao desligar `VITE_DEMO_MODE=false` e configurar `VITE_API_URL`, a aplicação se conecta normalmente a um backend REST real.

---

## Stack Tecnológica

- **Core**: React 19, Vite 7, React Router DOM 7
- **Estado & API REST**: TanStack React Query v5, Axios
- **Estilização & Animações**: Tailwind CSS v4, Motion (`motion/react`), Swiper
- **Formulários & UX**: IMask, SweetAlert2, React Modal, QR Scanner, React PDF

---

## Como Testar a Versão Demo

1. **Pelo botão 1-clique**: acesse `/login/` ou clique em **"Entrar como Demo"** na barra discreta no canto inferior esquerdo.
2. **Explore as áreas logadas**:
   - Veja as compras e números da sorte já populados em **Minhas Compras**;
   - Cadastre uma nova nota fiscal em **Cadastrar Compra** e veja ela aparecer na lista e somar `+1 chance`;
   - Jogue em **Gamificação** e confira novos prêmios em **Meus Prêmios**;
   - Edite dados em **Meus Dados** e recarregue a página para confirmar a persistência no `localStorage`.
3. **Resetar estado**: clique em **"Resetar dados"** no banner de Modo Portfólio a qualquer momento.

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/clyver0/react-promo-campaign-platform.git
cd react-promo-campaign-platform

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente (opcional — .env já vem em modo demo)
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

### Build de Produção

```bash
npm run build
npm run preview
```

---

## Deploy na Vercel

O projeto já inclui `vercel.json` configurado para SPA routing (React Router):

1. Suba este repositório para o seu GitHub pessoal.
2. Importe o repositório na [Vercel](https://vercel.com/).
3. Nas variáveis de ambiente da Vercel, adicione `VITE_DEMO_MODE=true`.
4. Clique em **Deploy**.

---

## Nota de Privacidade

Esta versão foi higienizada para fins de portfólio: não contém credenciais, tokens de produção, tags de analytics/ads ou dados reais de consumidores. Todos os dados exibidos são fictícios.
