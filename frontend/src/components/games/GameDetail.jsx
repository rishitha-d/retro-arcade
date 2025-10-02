import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    async function fetchGame() {
      try {
        const res = await fetch(`/api/games/${id}`);
        const data = await res.json();
        if (res.ok) setGame(data);
        else setError(data.error || "Failed to fetch game");
      } catch {
        setError("Failed to fetch game");
      } finally {
        setLoading(false);
      }
    }
    async function fetchReviews() {
      const res = await fetch(`/api/games/${id}/reviews`);
      setReviews(await res.json());
    }
    async function fetchAverage() {
      const res = await fetch(`/api/games/${id}/average-rating`);
      setAverage(await res.json());
    }
    fetchGame();
    fetchReviews();
    fetchAverage();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch(`/api/games/${id}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ rating, comment: reviewText }),
      });
      if (res.ok) {
        setReviewText("");
        setRating(5);
        // Refresh reviews and average
        const reviewsRes = await fetch(`/api/games/${id}/reviews`);
        setReviews(await reviewsRes.json());
        const avgRes = await fetch(`/api/games/${id}/average-rating`);
        setAverage(await avgRes.json());
      } else {
        const data = await res.json();
        setSubmitError(data.error || "Failed to submit review");
      }
    } catch {
      setSubmitError("Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div>Loading game...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!game) return null;

  return (
    <div>
      <h2>{game.title}</h2>
      <div>{game.description}</div>
      <div style={{ margin: "1rem 0" }}>
        <button onClick={() => window.open(game.embedurl, "_blank")}>Play Game</button>
        {/* Or use iframe if you want to embed: */}
        {/* <iframe src={game.embedurl} title={game.title} width="800" height="600" /> */}
      </div>
      <div>
        <strong>Average Rating:</strong> {average?.averageRating ? average.averageRating.toFixed(2) : "No ratings yet"} ({average?.reviewCount || 0} reviews)
      </div>
      <h3>Reviews</h3>
      {reviews.length === 0 ? (
        <div>No reviews yet.</div>
      ) : (
        <ul>
          {reviews.map((r) => (
            <li key={r.review_id}>
              <strong>{r.User?.username || "Anonymous"}</strong>: {r.rating}★<br />
              {r.comment}
            </li>
          ))}
        </ul>
      )}
      {isLoggedIn && (
        <form onSubmit={handleSubmit} style={{ marginTop: "2rem" }}>
          <h4>Add Your Review</h4>
          {submitError && <div style={{ color: "red" }}>{submitError}</div>}
          <label>
            Rating:
            <select value={rating} onChange={e => setRating(Number(e.target.value))}>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <br />
          <textarea
            value={reviewText}
            onChange={e => setReviewText(e.target.value)}
            placeholder="Write your review..."
            required
            rows={3}
            style={{ width: "100%" }}
          />
          <br />
          <button type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit Review"}</button>
        </form>
      )}
      {!isLoggedIn && <div style={{ marginTop: "1rem" }}>Log in to add a review.</div>}
    </div>
  );
}
