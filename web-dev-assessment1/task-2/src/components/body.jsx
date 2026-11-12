import React from "react";
const movies = [
  {
    title: "Who Framed Roger Rabbit (1988)",
    description:
      "In a world where cartoons and humans coexist, a detective must solve a zany, high-stakes mystery. Packed with wild humor, groundbreaking animation, and noir twists, this unique film will pull you into a world where anything is possible!",
    poster: "who-framed-roger-rabbit.jpg",
  },
  {
    title: "Hook (1991)",
    description:
      "Rediscover Neverland in this thrilling twist on Peter Pan! Robin Williams stars as a grown-up Peter, who must rediscover his inner child to rescue his kids from the clutches of Captain Hook. Adventure, magic, and nostalgia blend in this timeless family classic.",
    poster: "hook.jpg",
  },
  {
    title: "La La Land (2016)",
    description:
      "Love, dreams, and the magic of LA take center stage in this musical masterpiece. Watch as two starry-eyed artists navigate passion and ambition in a world where every moment feels like a cinematic spectacle!",
    poster: "la-la-land.jpg",
  },
  {
    title: "Hidden Figures (2016)",
    description:
      "Three unsung heroes of NASA's space race take the spotlight in this inspiring true story. Battling discrimination and defying the odds, these brilliant African-American women prove that intelligence, perseverance, and unity can change history and break barriers.",
    poster: "hidden-figures.jpg",
  },
  {
    title: "Palm Springs (2020)",
    description:
      "A never-ending wedding day turns into an unforgettable time-loop romance! Stuck in the same day, two strangers find love, chaos, and meaning in the most unexpected ways.",
    poster: "palm-springs.jpg",
  },
  {
    title: "Barbie (2023)",
    description:
      "Step into the dazzling world of Barbie as she embarks on an unexpected journey from her perfect doll life to the real world. Filled with humor, heart, and empowering messages, this vibrant adventure redefines what it means to dream big!",
    poster: "barbie.jpg",
  },
];
function MovieCard({ movie, index }) {
  return (
    <article className={`movie-card movie-${index}`}>
      <img
        src={`/assets/${movie.poster}`}
        alt={`${movie.title} poster`}
      />

      <div className="movie-details">
        <h2>{movie.title}</h2>
        <p>{movie.description}</p>
        <button type="button">WATCH NOW</button>
      </div>
    </article>
  );
}
export { movies, MovieCard };
