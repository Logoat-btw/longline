import React, { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useCardStore, useGameStore } from "../../stores/useStore";
import DraggableCard from "../Card/DraggableCard";
import DroppableZone from "../Card/DroppableZone";
import CardComponent from "../Card/CardComponent";
import GameOverModal from "../GameOverModal";

const HardMode = observer(() => {
  const cardStore = useCardStore();
  const gameStore = useGameStore();
  const [showGameOver, setShowGameOver] = useState(false);
  const [totalCards, setTotalCards] = useState(0);

  useEffect(() => {
    if (cardStore.isLoaded) {
      gameStore.initializeGame();
      setTotalCards(cardStore.cards.length + gameStore.placedCards.length);
    }
  }, [cardStore.isLoaded]);

  const handleValidate = () => {
    const score = gameStore.validateHardMode();
    setShowGameOver(true);
  };

  const handleRestart = () => {
    setShowGameOver(false);
    gameStore.resetGame();
    if (cardStore.isLoaded) {
      cardStore.restoreAllCards();
      gameStore.initializeGame();
      setTotalCards(cardStore.cards.length + gameStore.placedCards.length);
    }
  };

  const handleReset = () => {
    if (gameStore.placedCards.length > 1) {
      const cardsToRestore = gameStore.placedCards.slice(1);
      cardsToRestore.forEach((card) => {
        cardStore.addCard(card);
      });

      gameStore._placedCards = [gameStore.placedCards[0]];
    }
  };

  const handleDirectPlacement = (card, index) => {
    gameStore.insertCardDirectly(card, index);
  };

  const allCardsPlaced = cardStore.cards.length === 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-gray-200 p-8 flex flex-col items-center gap-6">
      <h1 className="text-5xl font-extrabold text-green-700 mt-4">
        Mode Difficile
      </h1>

      <p className="text-lg text-gray-600 mb-4">
        Placez toutes les cartes dans l'ordre chronologique puis validez votre
        timeline.
      </p>

      {/* Indicateur de progression */}
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-700">
          Cartes placées : {gameStore.placedCards.length} / {totalCards}
        </p>
        <div className="w-64 bg-gray-200 rounded-full h-2 mt-2 mx-auto">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${
                totalCards > 0
                  ? (gameStore.placedCards.length / totalCards) * 100
                  : 0
              }%`,
            }}
          ></div>
        </div>
      </div>

      {/* Cartes à classer */}
      <section className="w-full max-w-7xl bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-gray-300 shadow-xl">
        <div className="flex justify-center gap-4 flex-wrap">
          {cardStore.cards.map((card) => (
            <DraggableCard key={card.id} card={card} />
          ))}
          {cardStore.cards.length === 0 && (
            <p className="text-gray-500 text-lg font-medium py-8">
              Toutes les cartes ont été placées ! 🎉
            </p>
          )}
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
                addDrop={handleDirectPlacement}
                disabled={false}
              />
              <CardComponent card={card} isPending={false} />
            </React.Fragment>
          ))}

          {/* Zone après la dernière carte */}
          <DroppableZone
            positionIndex={gameStore.placedCards.length}
            addDrop={handleDirectPlacement}
            disabled={false}
          />
        </div>
      </section>

      {/* Boutons d'action principaux */}
      <div className="flex gap-4 mt-6">
        <button
          className="px-8 py-4 bg-gray-600 text-white text-lg font-bold rounded-xl hover:bg-gray-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          onClick={handleReset}
          disabled={gameStore.placedCards.length <= 1}
        >
          Recommencer
        </button>

        <button
          className={`px-8 py-4 text-lg font-bold rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg ${
            allCardsPlaced
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-400 text-gray-600 cursor-not-allowed"
          }`}
          onClick={handleValidate}
          disabled={!allCardsPlaced}
        >
          {allCardsPlaced
            ? "Valider la timeline"
            : `Placez toutes les cartes (${cardStore.cards.length} restantes)`}
        </button>
      </div>

      {/* GameOver Modal */}
      <GameOverModal
        isVisible={showGameOver}
        onRestart={handleRestart}
        score={gameStore.score}
        totalCards={totalCards}
        mode="hard"
      />
    </main>
  );
});

export default HardMode;
