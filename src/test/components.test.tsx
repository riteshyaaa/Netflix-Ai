import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../utils/userSlice";
import moviesReducer from "../utils/moviesSlice";
import gptReducer from "../utils/gptSlice";
import configReducer from "../utils/configLanguage";
import watchlistReducer from "../utils/watchlistSlice";
import MovieCard from "../components/MovieCard";
import MovieList from "../components/MovieList";
import VideoTitle from "../components/VideoTitle";
import { ShimmerCard, ShimmerMovieList, ShimmerHero } from "../components/Shimmer";
import GptMovieSuggestion from "../components/GptMovieSuggestion";

// Mock Firebase
vi.mock("../utils/firebase", () => ({
  auth: { currentUser: null },
  db: {},
}));

// Helper to create a test store
const createTestStore = (preloadedState?: any) =>
  configureStore({
    reducer: {
      user: userReducer,
      movies: moviesReducer,
      gpt: gptReducer,
      config: configReducer,
      watchlist: watchlistReducer,
    },
    preloadedState,
  });

// Wrapper component for tests
const TestWrapper: React.FC<{ children: React.ReactNode; store?: any }> = ({
  children,
  store,
}) => (
  <Provider store={store || createTestStore()}>
    <MemoryRouter>{children}</MemoryRouter>
  </Provider>
);

describe("MovieCard", () => {
  it("should render movie poster image", () => {
    render(
      <TestWrapper>
        <MovieCard poster="/test-poster.jpg" title="Test Movie" movieId={123} />
      </TestWrapper>
    );

    const img = screen.getByAltText("Test Movie");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      "src",
      "https://image.tmdb.org/t/p/w500/test-poster.jpg"
    );
  });

  it("should not render if poster is null", () => {
    const { container } = render(
      <TestWrapper>
        <MovieCard poster={null} title="Test Movie" movieId={123} />
      </TestWrapper>
    );
    expect(container.firstChild).toBeNull();
  });

  it("should link to movie detail page", () => {
    render(
      <TestWrapper>
        <MovieCard poster="/poster.jpg" title="Linked Movie" movieId={456} />
      </TestWrapper>
    );

    const link = screen.getByRole("listitem");
    expect(link).toHaveAttribute("href", "/movie/456");
  });

  it("should have proper aria-label", () => {
    render(
      <TestWrapper>
        <MovieCard poster="/poster.jpg" title="Accessible Movie" movieId={789} />
      </TestWrapper>
    );

    const link = screen.getByLabelText("View details for Accessible Movie");
    expect(link).toBeInTheDocument();
  });

  it("should have lazy loading on image", () => {
    render(
      <TestWrapper>
        <MovieCard poster="/poster.jpg" title="Lazy Movie" movieId={101} />
      </TestWrapper>
    );

    const img = screen.getByAltText("Lazy Movie");
    expect(img).toHaveAttribute("loading", "lazy");
  });
});

describe("MovieList", () => {
  const mockMovies = [
    { id: 1, title: "Movie 1", poster_path: "/poster1.jpg" },
    { id: 2, title: "Movie 2", poster_path: "/poster2.jpg" },
    { id: 3, title: "Movie 3", poster_path: null },
  ] as any;

  it("should render title and movie cards", () => {
    render(
      <TestWrapper>
        <MovieList title="Now Playing" movies={mockMovies} />
      </TestWrapper>
    );

    expect(screen.getByText("Now Playing")).toBeInTheDocument();
    expect(screen.getByAltText("Movie 1")).toBeInTheDocument();
    expect(screen.getByAltText("Movie 2")).toBeInTheDocument();
  });

  it("should not render if movies is null", () => {
    const { container } = render(
      <TestWrapper>
        <MovieList title="Empty" movies={null} />
      </TestWrapper>
    );
    expect(container.firstChild).toBeNull();
  });

  it("should not render if movies array is empty", () => {
    const { container } = render(
      <TestWrapper>
        <MovieList title="Empty" movies={[]} />
      </TestWrapper>
    );
    expect(container.firstChild).toBeNull();
  });
});

describe("VideoTitle", () => {
  it("should render title and overview", () => {
    render(
      <VideoTitle title="Test Movie" overview="This is a great movie." />
    );

    expect(screen.getByText("Test Movie")).toBeInTheDocument();
    expect(screen.getByText("This is a great movie.")).toBeInTheDocument();
  });

  it("should have Play and More Info buttons", () => {
    render(<VideoTitle title="Action Film" overview="Exciting action." />);

    expect(screen.getByLabelText("Play Action Film")).toBeInTheDocument();
    expect(
      screen.getByLabelText("More info about Action Film")
    ).toBeInTheDocument();
  });
});

describe("Shimmer Components", () => {
  it("should render ShimmerCard", () => {
    const { container } = render(<ShimmerCard />);
    expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("should render ShimmerMovieList with multiple cards", () => {
    const { container } = render(<ShimmerMovieList />);
    const cards = container.querySelectorAll(".animate-pulse");
    expect(cards.length).toBeGreaterThan(1);
  });

  it("should render ShimmerHero", () => {
    const { container } = render(<ShimmerHero />);
    expect(container.querySelector(".aspect-video")).toBeInTheDocument();
  });
});

describe("GptMovieSuggestion", () => {
  it("should show loading state", () => {
    const store = createTestStore({
      gpt: {
        showGptSearch: true,
        movieNames: null,
        movieResults: null,
        isLoading: true,
        error: null,
      },
      user: null,
      movies: {
        nowPlayingMovies: null,
        popularMovies: null,
        topRatedMovies: null,
        upcomingMovies: null,
        trendingMovies: null,
        trailerVideo: null,
      },
      config: { language: "en" },
      watchlist: { movies: [], isLoading: false, error: null },
    });

    render(
      <TestWrapper store={store}>
        <GptMovieSuggestion />
      </TestWrapper>
    );

    expect(screen.getByText("Finding movies for you...")).toBeInTheDocument();
  });

  it("should show error state", () => {
    const store = createTestStore({
      gpt: {
        showGptSearch: true,
        movieNames: null,
        movieResults: null,
        isLoading: false,
        error: "API Error occurred",
      },
      user: null,
      movies: {
        nowPlayingMovies: null,
        popularMovies: null,
        topRatedMovies: null,
        upcomingMovies: null,
        trendingMovies: null,
        trailerVideo: null,
      },
      config: { language: "en" },
      watchlist: { movies: [], isLoading: false, error: null },
    });

    render(
      <TestWrapper store={store}>
        <GptMovieSuggestion />
      </TestWrapper>
    );

    expect(screen.getByText("API Error occurred")).toBeInTheDocument();
  });

  it("should render nothing when no results", () => {
    const store = createTestStore({
      gpt: {
        showGptSearch: true,
        movieNames: null,
        movieResults: null,
        isLoading: false,
        error: null,
      },
      user: null,
      movies: {
        nowPlayingMovies: null,
        popularMovies: null,
        topRatedMovies: null,
        upcomingMovies: null,
        trendingMovies: null,
        trailerVideo: null,
      },
      config: { language: "en" },
      watchlist: { movies: [], isLoading: false, error: null },
    });

    const { container } = render(
      <TestWrapper store={store}>
        <GptMovieSuggestion />
      </TestWrapper>
    );

    expect(container.firstChild).toBeNull();
  });
});
