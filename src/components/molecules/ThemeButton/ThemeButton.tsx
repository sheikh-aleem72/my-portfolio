import { useAppStore } from "@/store/useAppStore";

export default function ThemeButton() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return <button onClick={toggleTheme}>Current theme: {theme}</button>;
}
