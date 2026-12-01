import Navigation from "@/components/layout/Navigation";
import GameLoader from "@/components/game/GameLoader";
import "@/components/game/game.css";

export const metadata = {
  title: "Game | UBC Climbing Club",
};

export default function Game() {
  return (
    <main className="w-full h-screen overflow-hidden">
      <Navigation />
      <GameLoader />
    </main>
  );
}
