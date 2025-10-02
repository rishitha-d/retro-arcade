// src/pages/Home.jsx
import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";

export default function Home() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/games")
      .then((res) => res.json())
      .then((data) => setGames(data.slice(0, 25))) // show only 25 games
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="grid-container">
      {games.map((game) => (
        <GameCard key={game.id} title={game.title} thumbnail={game.thumbnail} />
      ))}
    </div>
  );
}
