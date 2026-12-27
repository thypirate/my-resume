import { create } from "zustand";
import type { ZoneId, Panel } from "../game/zones";

type Mode = "reading" | "loading" | "playing" | "failed";
interface PortfolioStore {
  mode: Mode;
  nearZone: ZoneId | null;
  activeZone: Panel | null;
  openZone: (id: Panel) => void;
  closeOverlay: () => void;
}
export const useStore = create<PortfolioStore>(set => ({
  mode: "reading",
  nearZone: null,
  activeZone: null,
  openZone: activeZone => set({ activeZone }),
  closeOverlay: () => set({ activeZone: null }),
}));
