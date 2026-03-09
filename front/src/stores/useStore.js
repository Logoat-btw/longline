import {
  use
} from "react";
import {
  WaterlineContext
} from "./WaterlineContext";

export const useWaterlineStore = () => {
  const WaterlineStore = use(WaterlineContext);
  if (!WaterlineStore) {
    throw new Error("useWaterlineStore must be used within a WaterlineProvider");
  }
  return WaterlineStore;
};

export const useCardStore = () => {
  const WaterlineStore = useWaterlineStore();
  return WaterlineStore.cardStore;
};

export const useGameStore = () => {
  const WaterlineStore = useWaterlineStore();
  return WaterlineStore.gameStore;
};
export const useLeaderboardStore = () => {
  const WaterlineStore = useWaterlineStore();
  return WaterlineStore.leaderboardStore;
};