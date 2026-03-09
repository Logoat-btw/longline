import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router";

const Home = observer(() => {
  const navigate = useNavigate();

  const handlePlayClick = () => {
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-white to-gray-200 flex items-center justify-center p-6">
      <div className="max-w-4xl text-center flex flex-col items-center">
        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-gray-900 mb-4">
          Long<span className="text-yellow-500">line</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-xl">
          Place les cartes sur la ligne, du plus petit au plus grand. À toi de
          deviner l'ordre parfait !
        </p>
        <button
          onClick={handlePlayClick}
          className="bg-yellow-500 hover:bg-yellow-600 text-white text-lg font-semibold px-8 py-4 rounded-full shadow-lg transition duration-300 ease-in-out"
        >
          Commencer à jouer
        </button>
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
});

export default Home;
