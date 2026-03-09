import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useLeaderboardStore } from "../stores/useStore";

const Leaderboard = observer(() => {
  const leaderboardStore = useLeaderboardStore();

  useEffect(() => {
    leaderboardStore.loadLeaderboard();
  }, []);

  if (!leaderboardStore.isLoaded) return <div>Chargement...</div>;
  if (leaderboardStore.error)
    return <div>Erreur : {leaderboardStore.error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Leaderboard</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th>Joueur</th>
            <th>Durée</th>
            <th>Difficulté</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardStore.entries.map((entry, idx) => (
            <tr key={idx}>
              <td>{entry.user}</td>
              <td>{entry.duration} s</td>
              <td>{entry.difficulty}</td>
              <td>{entry.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default Leaderboard;
