import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_OPTIONS, IMG_CDN_URL_ORIGINAL, IMG_CDN_URL } from "../utils/constants";
import Header from "./Header";
import MovieList from "./MovieList";
import useWatchlist from "../hooks/useWatchlist";
import type { MovieDetail, MovieCredits, Movie, MovieVideo } from "../types/movie";

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [credits, setCredits] = useState<MovieCredits | null>(null);
  const [similar, setSimilar] = useState<Movie[] | null>(null);
  const [trailers, setTrailers] = useState<MovieVideo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { addMovie, removeMovie, isInWatchlist } = useWatchlist();

  useEffect(() => {
    const fetchMovieData = async (): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const [movieRes, creditsRes, similarRes, videosRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, API_OPTIONS),
          fetch(`https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`, API_OPTIONS),
          fetch(`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`, API_OPTIONS),
          fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, API_OPTIONS),
        ]);

        if (!movieRes.ok) throw new Error("Movie not found");

        const [movieData, creditsData, similarData, videosData] = await Promise.all([
          movieRes.json(),
          creditsRes.json(),
          similarRes.json(),
          videosRes.json(),
        ]);

        setMovie(movieData);
        setCredits(creditsData);
        setSimilar(similarData.results);
        setTrailers(videosData.results?.filter((v: MovieVideo) => v.type === "Trailer") || []);
      } catch (err) {
        setError((err as Error).message || "Failed to load movie details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieData();
    window.scrollTo(0, 0);
  }, [id]);

  const handleWatchlistToggle = (): void => {
    if (!movie) return;
    if (isInWatchlist(movie.id)) {
      removeMovie(movie.id);
    } else {
      addMovie(movie);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-white text-xl animate-pulse">Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gray-900">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
          <p className="text-red-400 text-xl mb-4">{error || "Movie not found"}</p>
          <button onClick={() => navigate("/browse")} className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  const { title, overview, backdrop_path, poster_path, release_date, runtime, vote_average, genres, tagline } = movie;
  const topCast = credits?.cast?.slice(0, 10) || [];
  const director = credits?.crew?.find((c) => c.job === "Director");
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />

      <div className="relative w-full h-[50vh] md:h-[70vh]">
        {backdrop_path ? (
          <img src={IMG_CDN_URL_ORIGINAL + backdrop_path} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gray-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent" />
      </div>

      <div className="relative -mt-40 md:-mt-64 z-10 px-4 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10">
          <div className="shrink-0 mx-auto md:mx-0">
            {poster_path ? (
              <img src={IMG_CDN_URL + poster_path} alt={`${title} poster`} className="w-48 md:w-64 rounded-lg shadow-2xl" loading="lazy" />
            ) : (
              <div className="w-48 md:w-64 h-72 md:h-96 bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">No Poster</span>
              </div>
            )}
          </div>

          <div className="text-white flex-1">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{title}</h1>
            {tagline && <p className="text-gray-400 italic text-lg mb-4">"{tagline}"</p>}

            <div className="flex flex-wrap gap-3 mb-4 text-sm md:text-base">
              {release_date && <span className="bg-gray-800 px-3 py-1 rounded-full">{new Date(release_date).getFullYear()}</span>}
              {runtime > 0 && <span className="bg-gray-800 px-3 py-1 rounded-full">{Math.floor(runtime / 60)}h {runtime % 60}m</span>}
              {vote_average > 0 && <span className="bg-yellow-600 px-3 py-1 rounded-full font-semibold">⭐ {vote_average.toFixed(1)}</span>}
            </div>

            {genres && genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {genres.map((genre) => (
                  <span key={genre.id} className="border border-gray-500 text-gray-300 px-3 py-1 rounded-full text-sm">{genre.name}</span>
                ))}
              </div>
            )}

            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 max-w-3xl">{overview}</p>
            {director && <p className="text-gray-400 mb-4"><span className="text-white font-semibold">Director:</span> {director.name}</p>}

            <div className="flex flex-wrap gap-3 mt-4">
              {trailers.length > 0 && (
                <a href={`https://www.youtube.com/watch?v=${trailers[0].key}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold">
                  ▶ Watch Trailer
                </a>
              )}
              <button
                onClick={handleWatchlistToggle}
                className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${inWatchlist ? "bg-green-700 text-white hover:bg-red-700" : "bg-gray-700 text-white hover:bg-gray-600"}`}
                aria-label={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
              >
                {inWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
              </button>
            </div>
          </div>
        </div>

        {topCast.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Top Cast</h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {topCast.map((actor) => (
                <div key={actor.id} className="shrink-0 w-28 md:w-32 text-center">
                  <img
                    src={actor.profile_path ? IMG_CDN_URL + actor.profile_path : "https://via.placeholder.com/200x300?text=No+Image"}
                    alt={actor.name}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover mx-auto mb-2"
                    loading="lazy"
                  />
                  <p className="text-white text-sm font-medium truncate">{actor.name}</p>
                  <p className="text-gray-400 text-xs truncate">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {similar && similar.length > 0 && (
          <section className="mt-12 pb-12">
            <MovieList title="Similar Movies" movies={similar} />
          </section>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
