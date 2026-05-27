import React, { memo } from "react";
import { IMG_CDN_URL } from "../utils/constants";
import { Link } from "react-router-dom";

interface MovieCardProps {
  poster: string | null;
  title?: string;
  movieId: number;
}

const MovieCard: React.FC<MovieCardProps> = memo(({ poster, title, movieId }) => {
  if (!poster) return null;

  return (
    <Link
      to={`/movie/${movieId}`}
      className="w-28 xs:w-32 sm:w-36 md:w-44 lg:w-48 p-1 sm:p-2 shrink-0 cursor-pointer transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-red-500 rounded-md"
      aria-label={`View details for ${title || "movie"}`}
      role="listitem"
    >
      <img
        alt={title || "Movie Poster"}
        src={IMG_CDN_URL + poster}
        className="rounded-md w-full aspect-[2/3] object-cover"
        loading="lazy"
        decoding="async"
      />
    </Link>
  );
});

MovieCard.displayName = "MovieCard";

export default MovieCard;
