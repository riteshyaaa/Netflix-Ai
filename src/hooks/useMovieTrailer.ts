import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTrailerVideo } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";
import type { RootState } from "../utils/appStore";
import type { MovieVideo } from "../types/movie";

const useMovieTrailer = (movieId: number): void => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector(
    (store: RootState) => store.movies.trailerVideo
  );

  const getMovieVideos = async (): Promise<void> => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      const filterData: MovieVideo[] = json.results.filter(
        (video: MovieVideo) => video.type === "Trailer"
      );
      const trailer = filterData.length ? filterData[0] : json.results[0];
      if (trailer) {
        dispatch(addTrailerVideo(trailer));
      }
    } catch (error) {
      console.error("Failed to fetch movie trailer:", (error as Error).message);
    }
  };

  useEffect(() => {
    if (!trailerVideo) {
      getMovieVideos();
    }
  }, [movieId]);
};

export default useMovieTrailer;
