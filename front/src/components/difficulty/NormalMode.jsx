import React, { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useCardStore, useGameStore } from "../../stores/useStore";
import DraggableCard from "../Card/DraggableCard";
import DroppableZone from "../Card/DroppableZone";
import CardComponent from "../Card/CardComponent";
import GameOverModal from "../GameOverModal";

const NormalMode = observer(() => {
  const cardStore = useCardStore();
  const gameStore = useGameStore();
  const [feedback, setFeedback] = useState(null);
  const [showGameOver, setShowGameOver] = useState(false);

  useEffect(() => {
    if (cardStore.isLoaded) {
      gameStore.initializeGame();
    }
  }, [cardStore.isLoaded]);

  useEffect(() => {
    if (
      cardStore.cards.length === 0 &&
      !gameStore.showValidationButtons &&
      gameStore.score > 0
    ) {
      setShowGameOver(true);
    }
  }, [
    cardStore.cards.length,
    gameStore.showValidationButtons,
    gameStore.score,
  ]);

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => {
        setFeedback(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleValidate = () => {
    const wasCorrect = gameStore.checkCardPosition(
      gameStore.pendingCard,
      gameStore.pendingPosition
    );

    if (wasCorrect) {
      setFeedback({
        type: "success",
        message: `Parfait ! Score: ${gameStore.score + 1}`,
      });
    } else {
      setFeedback({
        type: "warning",
        message: "Carte mal placée ! Repositionnement automatique...",
      });
    }

    gameStore.validateCardPlacement();
  };

  const handleCancel = () => {
    setFeedback({ type: "info", message: "Placement annulé. Réessayez !" });
    gameStore.cancelCardPlacement();
  };

  const handleRestart = () => {
    setShowGameOver(false);
    gameStore.resetGame();

    if (cardStore.isLoaded) {
      gameStore.initializeGame();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-gray-200 p-8 flex flex-col items-center gap-6">
      <h1 className="text-5xl font-extrabold text-blue-700 mt-4">
        Mode Normal
      </h1>

      <p className="text-lg text-gray-600 mb-4">
        Placez une carte et validez votre choix avec les boutons.
      </p>

      {/* Affichage du score */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-gray-300 shadow-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            🏆 {gameStore.score}
          </div>
          <div className="text-sm text-gray-600">Score</div>
        </div>
      </div>

      {/* Cartes à classer */}
      <section className="w-full max-w-7xl bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-gray-300 shadow-xl">
        <div className="flex justify-center gap-4 flex-wrap">
          {cardStore.cards.map((card) => (
            <DraggableCard key={card.id} card={card} />
          ))}
        </div>
      </section>

      {/* Zone de classement */}
      <section className="w-full max-w-7xl bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-300 shadow-2xl mt-6">
        <div className="flex justify-center gap-4 flex-wrap items-center">
          {gameStore.placedCards.map((card, index) => (
            <React.Fragment key={card.id}>
              {/* Zone avant la carte */}
              <DroppableZone
                positionIndex={index}
                addDrop={(card, index) => gameStore.insertCardAt(card, index)}
                disabled={gameStore.showValidationButtons}
              />
              <CardComponent
                card={card}
                isPending={gameStore.pendingCard?.id === card.id}
              />
            </React.Fragment>
          ))}

          {/* Zone après la dernière carte */}
          <DroppableZone
            positionIndex={gameStore.placedCards.length}
            addDrop={(card, index) => gameStore.insertCardAt(card, index)}
            disabled={gameStore.showValidationButtons}
          />
        </div>

        {/* Boutons de validation */}
        {gameStore.showValidationButtons && (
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

      {/* Feedback dynamique */}
      {feedback && (
        <div
          className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg transition-all duration-300 z-50 ${
            feedback.type === "success"
              ? "bg-green-100 border-l-4 border-green-500 text-green-700"
              : feedback.type === "warning"
              ? "bg-orange-100 border-l-4 border-orange-500 text-orange-700"
              : "bg-blue-100 border-l-4 border-blue-500 text-blue-700"
          }`}
        >
          <p className="font-medium flex items-center">
            {feedback.type === "success" && <span className="mr-2">✅</span>}
            {feedback.type === "warning" && <span className="mr-2">⚠️</span>}
            {feedback.type === "info" && <span className="mr-2">ℹ️</span>}
            {feedback.message}
          </p>
        </div>
      )}

      {/* Feedback pour l'attente de validation */}
      {gameStore.showValidationButtons && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md">
          <p className="font-medium">
            Carte placée ! Validez votre choix ou annulez pour la remettre dans
            la pile.
          </p>
        </div>
      )}

      {/* GameOver Modal */}
      <GameOverModal
        isVisible={showGameOver}
        onRestart={handleRestart}
        score={gameStore.score}
        totalCards={gameStore.placedCards.length}
        mode="normal"
      />
    </main>
  );
});

export default NormalMode;
