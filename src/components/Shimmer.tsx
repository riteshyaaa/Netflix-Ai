import React, { memo } from "react";

export const ShimmerCard: React.FC = memo(() => (
  <div className="w-36 md:w-48 h-56 md:h-72 p-2 shrink-0">
    <div className="w-full h-full bg-gray-700 rounded-md animate-pulse" />
  </div>
));
ShimmerCard.displayName = "ShimmerCard";

export const ShimmerMovieList: React.FC = memo(() => (
  <div className="px-6 py-2">
    <div className="h-8 w-48 bg-gray-700 rounded animate-pulse my-4" />
    <div className="flex gap-2 overflow-hidden">
      {Array(8)
        .fill("")
        .map((_, i) => (
          <ShimmerCard key={i} />
        ))}
    </div>
  </div>
));
ShimmerMovieList.displayName = "ShimmerMovieList";

export const ShimmerHero: React.FC = memo(() => (
  <div className="w-screen aspect-video bg-gray-900 animate-pulse relative">
    <div className="absolute pt-[20%] px-6 md:px-24">
      <div className="h-10 md:h-16 w-64 md:w-96 bg-gray-700 rounded mb-4" />
      <div className="hidden md:block h-4 w-80 bg-gray-700 rounded mb-2" />
      <div className="hidden md:block h-4 w-64 bg-gray-700 rounded mb-6" />
      <div className="flex gap-3">
        <div className="h-10 md:h-14 w-28 md:w-36 bg-gray-700 rounded-lg" />
        <div className="hidden md:block h-14 w-36 bg-gray-700 rounded-lg" />
      </div>
    </div>
  </div>
));
ShimmerHero.displayName = "ShimmerHero";

const Shimmer: React.FC = memo(() => (
  <div className="bg-black min-h-screen">
    <div className="flex justify-between items-center px-8 py-4">
      <div className="h-10 w-32 bg-gray-800 rounded animate-pulse" />
      <div className="flex gap-3">
        <div className="h-10 w-24 bg-gray-800 rounded animate-pulse" />
        <div className="h-10 w-10 bg-gray-800 rounded-lg animate-pulse" />
      </div>
    </div>
    <ShimmerHero />
    <div className="bg-black -mt-32 relative z-20">
      <ShimmerMovieList />
      <ShimmerMovieList />
      <ShimmerMovieList />
    </div>
  </div>
));
Shimmer.displayName = "Shimmer";

export default Shimmer;
