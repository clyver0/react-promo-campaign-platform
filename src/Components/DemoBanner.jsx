import { DEMO_TOKEN, resetDemoState } from "../mocks/demoData";

export const DemoBanner = () => {
  if (import.meta.env.VITE_DEMO_MODE !== "true") return null;

  const isLogged = Boolean(localStorage.getItem("token"));

  const handleDemoLogin = () => {
    localStorage.setItem("token", DEMO_TOKEN);
    window.location.href = "/minhas-compras/";
  };

  const handleReset = () => {
    resetDemoState();
    window.location.reload();
  };

  return (
    <aside
      aria-label="Aviso de modo demonstração"
      className="fixed bottom-3 left-3 z-50 flex flex-wrap items-center gap-2 rounded-xl bg-slate-900/95 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-sm border border-white/15"
    >
      <span className="font-semibold text-amber-300">Modo Portfólio</span>
      <span className="hidden sm:inline text-slate-300">
        · API REST simulada no navegador (localStorage)
      </span>

      {!isLogged && (
        <button
          type="button"
          onClick={handleDemoLogin}
          className="cursor-pointer rounded-lg bg-amber-400 px-2.5 py-1 font-bold text-slate-950 transition hover:bg-amber-300"
        >
          Entrar como Demo
        </button>
      )}

      <button
        type="button"
        onClick={handleReset}
        className="cursor-pointer rounded-lg bg-white/10 px-2.5 py-1 font-medium text-white transition hover:bg-white/20"
      >
        Resetar dados
      </button>
    </aside>
  );
};
