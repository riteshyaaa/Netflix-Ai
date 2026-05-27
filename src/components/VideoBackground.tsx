import React, { memo } from "react";
import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";
import type { RootState } from "../utils/appStore";

interface VideoBackgroundProps {
  movieId: number;
}

const VideoBackground: React.FC<VideoBackgroundProps> = memo(({ movieId }) => {
  const trailerVideo = useSelector(
    (store: RootState) => store.movies.trailerVideo
  );
  useMovieTrailer(movieId);

  if (!trailerVideo) return null;

  return (
    <div className="w-screen aspect-video">
      <iframe
        className="w-screen aspect-video"
        src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0`}
        title="Movie trailer"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
});

VideoBackground.displayName = "VideoBackground";

export default VideoBackground;
