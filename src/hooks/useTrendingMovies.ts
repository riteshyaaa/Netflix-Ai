import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTrendingMovies } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";
import type { RootState } from "../utils/appStore";

const useTrendingMovies = (): void => {
  const dispatch = useDispatch();
  const trendingMovies = useSelector(
    (store: RootState) => store.movies.trendingMovies
  );

  const getTrendingMovies = async (): Promise<void> => {
    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/trending/movie/week",
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      dispatch(addTrendingMovies(json.results));
    } catch (error) {
      console.error("Failed to fetch trending movies:", (error as Error).message);
    }
  };

  useEffect(() => {
    if (!trendingMovies) {
      getTrendingMovies();
    }
  }, []);
};

export default useTrendingMovies;
