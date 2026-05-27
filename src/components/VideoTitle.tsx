import React, { memo } from "react";

interface VideoTitleProps {
  title: string;
  overview: string;
}

const VideoTitle: React.FC<VideoTitleProps> = memo(({ title, overview }) => {
  return (
    <div className="w-screen aspect-video pt-[30%] xs:pt-[25%] md:pt-[20%] px-4 sm:px-6 md:px-24 absolute text-white bg-gradient-to-r from-black">
      <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
        {title}
      </h1>
      <p className="hidden sm:inline-block py-4 md:py-6 text-sm md:text-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-gray-200 line-clamp-3">
        {overview}
      </p>
      <div className="my-3 md:my-4 flex gap-2 sm:gap-3">
        <button
          className="bg-white text-black py-1.5 sm:py-2 md:py-3 px-3 sm:px-6 md:px-10 text-sm sm:text-base md:text-xl rounded-md md:rounded-lg hover:bg-opacity-80 transition-colors font-semibold"
          aria-label={`Play ${title}`}
        >
          ▶ Play
        </button>
        <button
          className="hidden sm:inline-block bg-gray-500/60 text-white py-2 md:py-3 px-4 sm:px-6 md:px-10 text-sm sm:text-base md:text-xl rounded-md md:rounded-lg hover:bg-gray-500/80 transition-colors font-semibold"
          aria-label={`More info about ${title}`}
        >
          ⓘ More Info
        </button>
      </div>
    </div>
  );
});

VideoTitle.displayName = "VideoTitle";

export default VideoTitle;
