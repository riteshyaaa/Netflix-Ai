import React, { memo, useMemo } from "react";
import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import { ShimmerHero } from "./Shimmer";
import type { RootState } from "../utils/appStore";

const MainContainer: React.FC = memo(() => {
  const movies = useSelector(
    (store: RootState) => store.movies?.nowPlayingMovies
  );

  // Memoize derived data to avoid recalculation on unrelated re-renders
  const mainMovie = useMemo(() => {
    if (!movies || movies.length === 0) return null;
    return movies[0];
  }, [movies]);

  if (!mainMovie) return <ShimmerHero />;

  const { original_title, overview, id } = mainMovie;

  return (
    <div className="pt-[30%] md:pt-0">
      <VideoTitle title={original_title} overview={overview} />
      <VideoBackground movieId={id} />
    </div>
  );
});

MainContainer.displayName = "MainContainer";

export default MainContainer;
