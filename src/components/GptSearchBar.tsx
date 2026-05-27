import React, { useRef } from "react";
import lang from "../utils/languageConstants";
import { useSelector, useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult, setGptLoading, setGptError } from "../utils/gptSlice";
import openai from "../utils/openai";
import type { RootState } from "../utils/appStore";
import type { Movie } from "../types/movie";

const GptSearchBar: React.FC = () => {
  const langKey = useSelector((store: RootState) => store.config.language);
  const dispatch = useDispatch();
  const searchText = useRef<HTMLInputElement>(null);

  const searchMovieTMDB = async (movieName: string): Promise<Movie[]> => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          movieName
        )}&include_adult=false&language=en-US&page=1`,
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error(`TMDB search failed for: ${movieName}`);
      }

      const json = await response.json();
      return json.results;
    } catch (error) {
      console.error(`Error searching TMDB for "${movieName}":`, (error as Error).message);
      return [];
    }
  };

  const handleGptSearch = async (): Promise<void> => {
    const query = searchText.current?.value.trim();
    if (!query) return;

    dispatch(setGptLoading(true));
    dispatch(setGptError(null));

    try {
      const gptQuery = `Act as a Movie Recommendation system and suggest some movies for the query: "${query}". Only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya`;

      const gptResults = await openai.chat.completions.create({
        messages: [{ role: "user", content: gptQuery }],
        model: "gpt-3.5-turbo",
      });

      const gptMovies = gptResults.choices?.[0]?.message?.content?.split(",") || [];
      const movieNames = gptMovies.map((name: string) => name.trim());

      const promiseArray = movieNames.map((movie: string) => searchMovieTMDB(movie));
      const tmdbResults = await Promise.all(promiseArray);

      dispatch(addGptMovieResult({ movieNames, movieResults: tmdbResults }));
    } catch (error) {
      dispatch(
        setGptError("Failed to get movie recommendations. Please check your API key and try again.")
      );
    } finally {
      dispatch(setGptLoading(false));
    }
  };

  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center px-4">
      <form
        className="w-full md:w-1/2 grid grid-cols-12 bg-black rounded-lg overflow-hidden"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          className="p-3 md:p-4 m-2 col-span-9 rounded-md text-white bg-gray-800 border border-gray-600 focus:outline-none focus:border-red-500"
          type="text"
          placeholder={lang[langKey]?.gptPlaceholder || "What would you like to watch?"}
          aria-label="Search for movie recommendations"
        />
        <button
          className="py-2 px-2 md:px-4 m-2 col-span-3 bg-red-600 rounded-md text-white font-semibold hover:bg-red-700 transition-colors"
          onClick={handleGptSearch}
        >
          {lang[langKey]?.search || "Search"}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
