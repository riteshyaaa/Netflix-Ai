import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Shimmer from "./Shimmer";
import ErrorBoundary from "./ErrorBoundary";

const Login = lazy(() => import("./Login"));
const Browse = lazy(() => import("./Browse"));
const MovieDetails = lazy(() => import("./MovieDetails"));
const SearchPage = lazy(() => import("./SearchPage"));
const WatchlistPage = lazy(() => import("./WatchlistPage"));

const Body: React.FC = () => {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: (
        <Suspense
          fallback={
            <div className="min-h-screen bg-black flex items-center justify-center">
              <div className="text-white text-xl animate-pulse">Loading...</div>
            </div>
          }
        >
          <Login />
        </Suspense>
      ),
    },
    {
      path: "/browse",
      element: (
        <ErrorBoundary>
          <ProtectedRoute>
            <Suspense fallback={<Shimmer />}>
              <Browse />
            </Suspense>
          </ProtectedRoute>
        </ErrorBoundary>
      ),
    },
    {
      path: "/movie/:id",
      element: (
        <ErrorBoundary>
          <ProtectedRoute>
            <Suspense fallback={<Shimmer />}>
              <MovieDetails />
            </Suspense>
          </ProtectedRoute>
        </ErrorBoundary>
      ),
    },
    {
      path: "/search",
      element: (
        <ErrorBoundary>
          <ProtectedRoute>
            <Suspense fallback={<Shimmer />}>
              <SearchPage />
            </Suspense>
          </ProtectedRoute>
        </ErrorBoundary>
      ),
    },
    {
      path: "/watchlist",
      element: (
        <ErrorBoundary>
          <ProtectedRoute>
            <Suspense fallback={<Shimmer />}>
              <WatchlistPage />
            </Suspense>
          </ProtectedRoute>
        </ErrorBoundary>
      ),
    },
  ]);

  return <RouterProvider router={appRouter} />;
};

export default Body;
