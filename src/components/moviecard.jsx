function MovieCard({ movie, onRemove }) {
  const stars = "⭐".repeat(movie.rating);

  return (
    <div className="movie-card">
      <h2>{movie.title}</h2>
      <p className="stars">{stars}</p>
      {movie.comment && <p className="comment">💬 {movie.comment}</p>}
      <button onClick={() => onRemove(movie.id)}>Remove</button>
    </div>
  );
}

export default MovieCard;