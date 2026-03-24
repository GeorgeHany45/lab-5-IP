import logo from './logo.svg';
import './App.css';

import { useState } from "react";
import MovieForm from "../src/components/movieform";
import MovieList from "../src/components/movielist";

function App() {
  const [movies, setMovies] = useState([]);

  function addMovie(movie) {
    setMovies([...movies, { ...movie, id: Date.now() }]);
  }

  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  return (
    <div className="app">
      <h1>🎬 Movies Watch List</h1>
      <MovieForm onAdd={addMovie} />
      <MovieList movies={movies} onRemove={removeMovie} />
    </div>
  );
}

export default App;
