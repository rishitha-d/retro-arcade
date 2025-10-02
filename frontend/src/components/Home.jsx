import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGames() {
      try {
        const res = await fetch("/api/games");
        const data = await res.json();
        if (res.ok) {
          setGames(data);
        } else {
          setError(data.error || "Failed to fetch games");
        }
      } catch (err) {
        setError("Failed to fetch games");
      } finally {
        setLoading(false);
      }
    }
    fetchGames();
  }, []);

  if (loading) return <div>Loading games...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div>
      <h1>Game List</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {games.map(game => (
          <li key={game.game_id} style={{ marginBottom: "1rem" }}>
            <Link to={`/games/${game.game_id}`} style={{ fontWeight: "bold" }}>
              {game.title}
            </Link>
            <div>{game.description}</div>
            {/* If you want to show the embed URL, use: */}
            {/* <div>{game.embedurl}</div> */}
          </li>
        ))}
      </ul>
    </div>
  );
} 