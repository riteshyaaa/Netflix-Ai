import { useState, useCallback } from "react";
import { API_OPTIONS } from "../utils/constants";
import type { Movie } from "../types/movie";

interface UseSearchMoviesReturn {
  searchResults: Movie[];
  isSearching: boolean;
  searchError: string | null;
  searchMovies: (query: string) => Promise<void>;
  clearSearch: () => void;
}

const useSearchMovies = (): UseSearchMoviesReturn => {
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const searchMovies = useCallback(async (query: string): Promise<void> => {
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          query.trim()
        )}&include_adult=false&language=en-US&page=1`,
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error(`Search failed with status: ${response.status}`);
      }

      const json = await response.json();
      setSearchResults(json.results || []);
    } catch (error) {
      setSearchError("Failed to search movies. Please try again.");
      console.error("Search movies error:", (error as Error).message);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const clearSearch = useCallback((): void => {
    setSearchResults([]);
    setSearchError(null);
  }, []);

  return {
    searchResults,
    isSearching,
    searchError,
    searchMovies,
    clearSearch,
  };
};

export default useSearchMovies;
