import { create } from "zustand";

type Theme = "light" | "dark";

interface AppState {
  theme: Theme;
  toggleTheme: () => void;

  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // simple state
  theme: "light",
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),

  activeSection: "home",
  setActiveSection: (section) => set({ activeSection: section }),
}));
