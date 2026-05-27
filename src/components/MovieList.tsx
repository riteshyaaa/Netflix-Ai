import React, { memo } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieListProps {
  title: string;
  movies: Movie[] | null;
}

const MovieList: React.FC<MovieListProps> = memo(({ title, movies }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="px-4 md:px-6 py-2" aria-label={`${title} movies`}>
      <h2 className="text-base sm:text-lg md:text-2xl lg:text-3xl py-3 md:py-4 text-white font-semibold">
        {title}
      </h2>
      <div
        className="flex overflow-x-scroll scrollbar-hide scroll-smooth"
        role="list"
        aria-label={`${title} movie list`}
      >
        <div className="flex gap-1 sm:gap-2">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movieId={movie.id}
              poster={movie.poster_path}
              title={movie.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

MovieList.displayName = "MovieList";

export default MovieList;
