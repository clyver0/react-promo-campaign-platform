import { createContext } from "react";

export const GameContext = createContext(null);

export const GameProvider = ({ children, gameEndDate }) => {
  const currentDate = new Date();
  const gameStart = "2026-09-01";
  // const gameEnd = "2026-11-01";

  const gameStartDate = new Date(`${gameStart}T00:00:00`);


  const gameIniciado = currentDate >= gameStartDate;
  const gameFinalizado = currentDate > gameEndDate;

  return (
    <GameContext.Provider
      value={{
        gameStartDate,
        gameEndDate,
        gameIniciado,
        gameFinalizado,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};