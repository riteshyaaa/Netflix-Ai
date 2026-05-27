import React, { memo } from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";
import type { RootState } from "../utils/appStore";

const GptMovieSuggestion: React.FC = memo(() => {
  const { movieNames, movieResults, isLoading, error } = useSelector(
    (store: RootState) => store.gpt
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-white text-xl animate-pulse">
          Finding movies for you...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-red-400 text-center px-4" role="alert">
          {error}
        </p>
      </div>
    );
  }

  if (!movieNames || !movieResults) return null;

  return (
    <div className="p-4 m-4 bg-black bg-opacity-90 rounded-lg">
      {movieNames.map((movieName, index) => (
        <MovieList key={movieName} title={movieName} movies={movieResults[index]} />
      ))}
    </div>
  );
});

GptMovieSuggestion.displayName = "GptMovieSuggestion";

export default GptMovieSuggestion;
