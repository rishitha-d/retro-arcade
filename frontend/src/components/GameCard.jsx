// src/components/GameCard.jsx
export default function GameCard({ title, thumbnail }) {
  return (
    <div className="game-card">
      <img src={thumbnail} alt={title} className="thumbnail" />
      <h3>{title}</h3>
    </div>
  );
}
