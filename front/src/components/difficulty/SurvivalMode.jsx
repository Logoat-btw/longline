import React, { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useCardStore, useGameStore } from "../../stores/useStore";
import DraggableCard from "../Card/DraggableCard";
import DroppableZone from "../Card/DroppableZone";
import CardComponent from "../Card/CardComponent";
import GameOverModal from "../GameOverModal";

const SurvivalMode = observer(() => {
  const cardStore = useCardStore();
  const gameStore = useGameStore();
  const [feedback, setFeedback] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (cardStore.isLoaded && !isInitialized) {
      gameStore.initSurvivalMode();
      setIsInitialized(true);
    }
  }, [cardStore.isLoaded, isInitialized, gameStore]);

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleValidate = () => {
    if (!gameStore.pendingCard) return;

    const wasCorrect = gameStore.checkCardPositionSurvival(
      gameStore.pendingCard,
      gameStore.pendingPosition
    );

    if (wasCorrect) {
      setFeedback({
        type: "success",
        message: `Excellent ! Score: ${gameStore.score + 1}`,
      });
    } else {
      setFeedback({
        type: "error",
        message: `Erreur ! Vies restantes: ${gameStore.lives - 1}`,
      });
    }

    gameStore.validateCardPlacementSurvival();
  };

  const handleCancel = () => {
    setFeedback({ type: "info", message: "Placement annulé. Réessayez !" });
    gameStore.cancelCardPlacementSurvival();
  };

  const handleRestart = () => {
    setFeedback(null);
    gameStore.restartSurvivalMode();
  };

  if (!cardStore.isLoaded || !isInitialized) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-red-100 via-white to-gray-200 p-8 flex items-center justify-center">
        <div className="text-2xl text-red-700 font-bold">Chargement...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-100 via-white to-gray-200 p-8 flex flex-col items-center gap-6">
      <h1 className="text-5xl font-extrabold text-red-700 mt-4">Mode Survie</h1>

      <p className="text-lg text-gray-600 mb-4">
        Survivez le plus longtemps possible ! 3 erreurs = Game Over
      </p>

      {/* Statistiques */}
      <div className="flex gap-8 bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-gray-300 shadow-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-red-600">
            ❤️ {gameStore.lives}
          </div>
          <div className="text-sm text-gray-600">Vies</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            🏆 {gameStore.score}
          </div>
          <div className="text-sm text-gray-600">Score</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            📚 {gameStore.placedCards.length}
          </div>
          <div className="text-sm text-gray-600">Timeline</div>
        </div>
      </div>

      {/* Carte actuelle à placer */}
      {gameStore.currentCard && !gameStore.gameOver && (
        <section className="w-full max-w-2xl bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-gray-300 shadow-xl">
          <h3 className="text-xl font-bold text-center mb-4 text-gray-700">
            Carte à placer :
          </h3>
          <div className="flex justify-center">
            <DraggableCard card={gameStore.currentCard} />
          </div>
        </section>
      )}

      {/* Zone de classement */}
      <section className="w-full max-w-7xl bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-300 shadow-2xl mt-6">
        <h3 className="text-xl font-bold text-center mb-4 text-gray-700">
          Timeline actuelle :
        </h3>
        <div className="flex justify-center gap-4 flex-wrap items-center overflow-x-auto pb-4">
          {gameStore.placedCards.map((card, index) => (
            <React.Fragment key={card.id}>
              <DroppableZone
                positionIndex={index}
                addDrop={(card, index) =>
                  gameStore.insertCardAtSurvival(card, index)
                }
                disabled={
                  gameStore.showValidationButtons ||
                  gameStore.gameOver ||
                  !gameStore.currentCard
                }
              />
              <CardComponent
                card={card}
                isPending={gameStore.pendingCard?.id === card.id}
              />
            </React.Fragment>
          ))}

          <DroppableZone
            positionIndex={gameStore.placedCards.length}
            addDrop={(card, index) =>
              gameStore.insertCardAtSurvival(card, index)
            }
            disabled={
              gameStore.showValidationButtons ||
              gameStore.gameOver ||
              !gameStore.currentCard
            }
          />
        </div>

        {/* Boutons de validation */}
        {gameStore.showValidationButtons && !gameStore.gameOver && (
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={handleValidate}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
              title="Valider le placement"
            >
              ✓
            </button>
            <button
              onClick={handleCancel}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
              title="Annuler le placement"
            >
              ✗
            </button>
          </div>
        )}
      </section>

      {/* GameOver Modal */}
      <GameOverModal
        isVisible={gameStore.gameOver}
        onRestart={handleRestart}
        score={gameStore.score}
        totalCards={gameStore.placedCards.length}
        isVictory={gameStore.lives > 0}
        mode="survival"
      />

      {/* Feedback */}
      {feedback && (
        <div
          className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg transition-all duration-300 z-40 ${
            feedback.type === "success"
              ? "bg-green-100 border-l-4 border-green-500 text-green-700"
              : feedback.type === "error"
              ? "bg-red-100 border-l-4 border-red-500 text-red-700"
              : feedback.type === "warning"
              ? "bg-orange-100 border-l-4 border-orange-500 text-orange-700"
              : "bg-blue-100 border-l-4 border-blue-500 text-blue-700"
          }`}
        >
          <p className="font-medium flex items-center">
            {feedback.type === "success" && <span className="mr-2">✅</span>}
            {feedback.type === "error" && <span className="mr-2">❌</span>}
            {feedback.type === "warning" && <span className="mr-2">⚠️</span>}
            {feedback.type === "info" && <span className="mr-2">ℹ️</span>}
            {feedback.message}
          </p>
        </div>
      )}

      {/* Instruction: attente de validation */}
      {gameStore.showValidationButtons && !gameStore.gameOver && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md">
          <p className="font-medium">
            Carte placée ! Validez votre choix ou annulez pour la replacer.
          </p>
        </div>
      )}

      {/* Instruction: chargement prochaine carte */}
      {!gameStore.currentCard && !gameStore.gameOver && gameStore.lives > 0 && (
        <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md">
          <p className="font-medium">Rechargement de la prochaine carte...</p>
        </div>
      )}
    </main>
  );
});

export default SurvivalMode;
