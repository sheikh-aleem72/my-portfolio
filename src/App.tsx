import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ThemeButton from "./components/molecules/ThemeButton/ThemeButton";

// Register the useGSAP plugin (optional but recommended best practice)
gsap.registerPlugin(useGSAP);

function App() {
  // 1. Create a ref for the container (scope) and the element to animate
  const container = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // 2. Use the useGSAP hook for safe animation
  useGSAP(
    () => {
      // Animation: Rotate and move the box
      gsap.to(boxRef.current, {
        x: 300,
        rotation: 360,
        duration: 2,
        ease: "power2.inOut",
        repeat: -1, // Infinite loop
        yoyo: true, // Reverse animation
      });
    },
    { scope: container }, // Scope ensures selectors only affect this component
  );

  return (
    // 3. Tailwind classes for layout and styling
    <main
      ref={container}
      className="flex min-h-screen flex-col items-center justify-center bg-slate-900"
    >
      <h1 className="mb-10 text-3xl font-bold text-white">
        GSAP + Tailwind + React
      </h1>

      <div
        ref={boxRef}
        className="h-24 w-24 rounded-xl bg-blue-500 shadow-lg shadow-blue-500/50"
      >
        {/* Box Content */}
      </div>
      <ThemeButton />
    </main>
  );
}

export default App;
