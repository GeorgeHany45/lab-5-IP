import MovieCard from "./moviecard";

function MovieList({ movies, onRemove }) {
  if (movies.length === 0) {
    return <p className="empty">No movies added yet. Start your list!</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default MovieList;