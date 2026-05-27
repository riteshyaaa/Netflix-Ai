import React, { useState, useEffect, useRef } from "react";
import Header from "./Header";
import MovieCard from "./MovieCard";
import useSearchMovies from "../hooks/useSearchMovies";

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState<string>("");
  const { searchResults, isSearching, searchError, searchMovies, clearSearch } =
    useSearchMovies();
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (query.trim().length >= 2) {
      debounceTimer.current = setTimeout(() => {
        searchMovies(query);
      }, 500);
    } else {
      clearSearch();
    }

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [query, searchMovies, clearSearch]);

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-24 md:pt-28 px-4 md:px-12">
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies, TV shows..."
              className="w-full p-4 pl-12 bg-gray-800 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-red-500 text-lg"
              aria-label="Search movies"
              autoFocus
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {query && (
              <button
                onClick={() => { setQuery(""); clearSearch(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {isSearching && (
          <div className="flex justify-center py-8">
            <div className="text-white text-lg animate-pulse">Searching...</div>
          </div>
        )}

        {searchError && (
          <div className="text-center py-8">
            <p className="text-red-400" role="alert">{searchError}</p>
          </div>
        )}

        {!isSearching && searchResults.length > 0 && (
          <div>
            <p className="text-gray-400 mb-4">
              Found {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for "{query}"
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {searchResults.map((movie) => (
                <MovieCard key={movie.id} movieId={movie.id} poster={movie.poster_path} title={movie.title} />
              ))}
            </div>
          </div>
        )}

        {!isSearching && query.length >= 2 && searchResults.length === 0 && !searchError && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No movies found for "{query}"</p>
            <p className="text-gray-500 mt-2">Try different keywords or check the spelling</p>
          </div>
        )}

        {!query && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎬</div>
            <p className="text-gray-400 text-lg">Start typing to search for movies</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
