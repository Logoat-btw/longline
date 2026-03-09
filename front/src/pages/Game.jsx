import { useParams } from "react-router";
import { useEffect } from "react";
import EasyMode from "../components/difficulty/EasyMode";
import MediumMode from "../components/difficulty/NormalMode";
import HardMode from "../components/difficulty/HardMode";
import SurvivalMode from "../components/difficulty/SurvivalMode";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TouchBackend } from "react-dnd-touch-backend";
import { observer } from "mobx-react-lite";
import { useCardStore, useGameStore } from "../stores/useStore";

const Game = observer(() => {
  const { difficulty } = useParams();
  const parsedDifficulty = parseInt(difficulty);
  const cardStore = useCardStore();
  const gameStore = useGameStore();
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  const backend = isTouchDevice ? TouchBackend : HTML5Backend;

  useEffect(() => {
    cardStore.reset();
    gameStore.reset();

    if (parsedDifficulty >= 0 && parsedDifficulty <= 3) {
      cardStore.initializeWithMode(parsedDifficulty);
    }
  }, [parsedDifficulty, cardStore, gameStore]);

  const renderGameMode = () => {
    switch (parsedDifficulty) {
      case 0:
        return <EasyMode />;
      case 1:
        return <MediumMode />;
      case 2:
        return <HardMode />;
      case 3:
        return <SurvivalMode />;
      default:
        return (
          <div className="min-h-screen flex items-center justify-center text-red-600 text-2xl font-semibold">
            Difficulté inconnue.
          </div>
        );
    }
  };

  if (!cardStore.isLoaded && parsedDifficulty >= 0 && parsedDifficulty <= 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-gray-200">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-700 mb-4">
            Chargement...
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto"></div>
        </div>
      </div>
    );
  }

  return <DndProvider backend={backend}>{renderGameMode()}</DndProvider>;
});

export default Game;
