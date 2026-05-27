import React, { memo, useMemo } from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";
import { ShimmerMovieList } from "./Shimmer";
import type { RootState } from "../utils/appStore";

const SecondaryContainer: React.FC = memo(() => {
  const movies = useSelector((store: RootState) => store.movies);
  const isLoading = !movies.nowPlayingMovies;

  // Memoize the movie categories to avoid unnecessary re-renders
  const categories = useMemo(
    () => [
      { title: "Now Playing", movies: movies.nowPlayingMovies },
      { title: "Trending", movies: movies.trendingMovies },
      { title: "Popular", movies: movies.popularMovies },
      { title: "Top Rated", movies: movies.topRatedMovies },
      { title: "Upcoming Movies", movies: movies.upcomingMovies },
    ],
    [
      movies.nowPlayingMovies,
      movies.trendingMovies,
      movies.popularMovies,
      movies.topRatedMovies,
      movies.upcomingMovies,
    ]
  );

  if (isLoading) {
    return (
      <div className="bg-black pb-10">
        <div className="relative z-20">
          <ShimmerMovieList />
          <ShimmerMovieList />
          <ShimmerMovieList />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black pb-10">
      <div className="-mt-52 md:-mt-80 relative z-20">
        {categories.map((category) => (
          <MovieList
            key={category.title}
            title={category.title}
            movies={category.movies}
          />
        ))}
      </div>
    </div>
  );
});

SecondaryContainer.displayName = "SecondaryContainer";

export default SecondaryContainer;
