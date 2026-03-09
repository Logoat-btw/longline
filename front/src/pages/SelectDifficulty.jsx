import { useNavigate } from "react-router";
import { useState } from "react";
import { useContext } from "react";
import { WaterlineContext } from "../stores/WaterlineContext";
import ProfileButton from "../components/User/ProfileButton";

const difficulties = [
  { label: "Facile", value: 0, color: "bg-green-400" },
  { label: "Moyen", value: 1, color: "bg-yellow-400" },
  { label: "Difficile", value: 2, color: "bg-orange-400" },
  { label: "Survie", value: 3, color: "bg-red-500" },
];

const SelectDifficulty = () => {
  const [showModal, setShowModal] = useState(false);
  const { authStore } = useContext(WaterlineContext);
  const navigate = useNavigate();
  const handleProfileClick = () => {
    if (
      authStore.user?.email === "visitor@example.com" ||
      (Array.isArray(authStore.user?.roles) &&
        authStore.user.roles.includes("ROLE_VISITOR"))
    ) {
      setShowModal(true);
    } else {
      navigate("/profile");
    }
  };
  const handleSelect = (level) => {
    navigate(`/play/${level}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-white to-gray-200 flex items-center justify-center p-6">
      <div className="max-w-4xl text-center flex flex-col items-center">
        <ProfileButton onClick={handleProfileClick} />
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Choisis une difficulté
        </h1>
        <div className="flex flex-wrap justify-center gap-4">
          {difficulties.map(({ label, value, color }) => (
            <button
              key={value}
              onClick={() => handleSelect(value)}
              className={`${color} hover:brightness-110 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-300`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm flex flex-col items-center">
            <h2 className="text-lg font-bold mb-4">
              Accès au profil restreint
            </h2>
            <p className="mb-6 text-center">
              Pour accéder au profil, veuillez vous connecter ou créer un
              compte.
            </p>
            <div className="flex gap-2">
              <button
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => setShowModal(false)}
              >
                Fermer
              </button>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                onClick={() => navigate("/auth")}
              >
                Se connecter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectDifficulty;
