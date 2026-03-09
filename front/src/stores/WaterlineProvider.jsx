import { WaterlineContext } from "./WaterlineContext";
import CardStore from "./card/CardStore";
import GameStore from "./game/GameStore";
import AuthStore from "./auth/AuthStore";
import LeaderboardStore from "./leaderboard/LeaderboardStore";

const authStore = new AuthStore();
const cardStore = new CardStore(authStore);
const gameStore = new GameStore(cardStore);
const leaderboardStore = new LeaderboardStore;

const WaterlineStore = {
  cardStore,
  gameStore,
  authStore,
  leaderboardStore,
};

export const WaterlineProvider = ({ children }) => {
  return <WaterlineContext value={WaterlineStore}>{children}</WaterlineContext>;
};
