import React from "react";
import Header from "./Header";
import { useSelector } from "react-redux";
import useWatchlist from "../hooks/useWatchlist";
import { IMG_CDN_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import type { RootState } from "../utils/appStore";

const WatchlistPage: React.FC = () => {
  const { watchlist, removeMovie } = useWatchlist();
  const { isLoading, error } = useSelector((store: RootState) => store.watchlist);

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <div className="pt-24 md:pt-28 px-4 md:px-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">My Watchlist</h1>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="text-white text-lg animate-pulse">Loading your watchlist...</div>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-red-400" role="alert">{error}</p>
          </div>
        )}

        {!isLoading && watchlist.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-gray-400 text-xl mb-2">Your watchlist is empty</p>
            <p className="text-gray-500 mb-6">Browse movies and add them to your watchlist.</p>
            <Link to="/browse" className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold">
              Browse Movies
            </Link>
          </div>
        )}

        {!isLoading && watchlist.length > 0 && (
          <>
            <p className="text-gray-400 mb-6">
              {watchlist.length} movie{watchlist.length !== 1 ? "s" : ""} in your watchlist
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {watchlist.map((movie) => (
                <div key={movie.id} className="bg-gray-800 rounded-lg overflow-hidden flex flex-col">
                  <Link to={`/movie/${movie.id}`} className="relative group">
                    <img
                      src={movie.poster_path ? IMG_CDN_URL + movie.poster_path : "https://via.placeholder.com/500x750?text=No+Poster"}
                      alt={movie.title}
                      className="w-full h-64 object-cover group-hover:opacity-80 transition-opacity"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/movie/${movie.id}`} className="text-white font-semibold text-lg hover:text-red-400 transition-colors line-clamp-1">
                        {movie.title}
                      </Link>
                      <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                        {movie.release_date && <span>{new Date(movie.release_date).getFullYear()}</span>}
                        {movie.vote_average > 0 && <span className="text-yellow-500">⭐ {movie.vote_average.toFixed(1)}</span>}
                      </div>
                      {movie.overview && <p className="text-gray-400 text-sm mt-2 line-clamp-2">{movie.overview}</p>}
                    </div>
                    <button
                      onClick={() => removeMovie(movie.id)}
                      className="mt-4 w-full py-2 px-4 bg-gray-700 text-red-400 rounded-md hover:bg-red-600 hover:text-white transition-colors text-sm font-medium"
                      aria-label={`Remove ${movie.title} from watchlist`}
                    >
                      Remove from Watchlist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;
