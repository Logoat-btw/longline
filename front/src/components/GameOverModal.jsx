import React from "react";
import { useNavigate } from "react-router";

const GameOverModal = ({
  isVisible,
  onRestart,
  score,
  totalCards,
  isVictory = true,
  mode = "normal",
  customMessage = null,
}) => {
  const navigate = useNavigate();

  if (!isVisible) return null;

  const handleGoHome = () => {
    navigate("/play");
  };

  const getModalContent = () => {
    switch (mode) {
      case "easy":
        return {
          emoji: "🎉",
          title: "Félicitations !",
          message: customMessage || "Vous avez terminé le mode facile !",
          titleColor: "text-blue-600",
        };
      case "normal":
        return {
          emoji: "🎉",
          title: "Félicitations !",
          message: customMessage || "Vous avez terminé le mode normal !",
          titleColor: "text-blue-600",
        };
      case "hard":
        return {
          emoji: "🎯",
          title: "Timeline validée !",
          message:
            customMessage ||
            `${score} carte(s) bien placée(s) sur ${totalCards}`,
          titleColor: "text-green-600",
        };
      case "survival":
        if (isVictory) {
          return {
            emoji: "🎉",
            title: "Victoire !",
            message: "Toutes les cartes ont été placées !",
            titleColor: "text-green-600",
          };
        } else {
          return {
            emoji: "💀",
            title: "Game Over",
            message: "Plus de vies restantes !",
            titleColor: "text-red-600",
          };
        }
      default:
        return {
          emoji: "🎉",
          title: "Partie terminée !",
          message: customMessage || "Félicitations !",
          titleColor: "text-blue-600",
        };
    }
  };

  const content = getModalContent();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-4">
        <div className="text-6xl mb-4">{content.emoji}</div>
        <h2 className={`text-3xl font-bold ${content.titleColor} mb-4`}>
          {content.title}
        </h2>
        <p className="text-gray-600 mb-2">{content.message}</p>
        <p className="text-xl font-semibold text-blue-600 mb-6">
          Score final : {score}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={onRestart}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            {mode === "hard" ? "Nouvelle partie" : "Rejouer"}
          </button>
          <button
            onClick={handleGoHome}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Accueil
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
