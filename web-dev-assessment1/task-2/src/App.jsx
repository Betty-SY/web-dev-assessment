import React from "react";
import Header from "./components/header";
import { movies, MovieCard } from "./components/body";
export default function App() {
  return (
    <>
      <Header />

      <main id="movies" className="movie-grid">
        {movies.map((movie, i) => (
          <MovieCard
            key={movie.title}
            movie={movie}
            index={i}
          />
        ))}
      </main>
    </>
  );
}