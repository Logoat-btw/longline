import React, { useContext, useState } from "react";
import { WaterlineContext } from "../../stores/WaterlineContext";
import Register from "./Register";
import LoginForm from "./LoginForm";

const AuthChoice = () => {
  const { authStore } = useContext(WaterlineContext);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleGuest = () => {
    authStore.loginAsGuest();
    window.location.href = "/play";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-gray-200 px-4 py-8">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-md flex flex-col items-center border border-gray-200">
        <h2 className="text-3xl font-extrabold mb-6 text-gray-900 tracking-tight">
          Bienvenue!
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-4">
          <button
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-full shadow-lg text-lg transition"
            onClick={() => setShowLogin(true)}
          >
            Se connecter
          </button>
          <button
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-full shadow text-lg transition"
            onClick={handleGuest}
          >
            Visiteur
          </button>
        </div>

        <div className="flex flex-col items-center mt-2 w-full">
          <button
            className="text-yellow-600 text-sm font-semibold hover:underline transition"
            onClick={() => setShowRegister(true)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              margin: 0,
            }}
            type="button"
          >
            S'inscrire
          </button>
        </div>
      </div>

      {showRegister && <Register onClose={() => setShowRegister(false)} />}
      {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default AuthChoice;
