import { describe, it, expect } from "vitest";
import userReducer, { addUser, removeUser } from "../utils/userSlice";
import moviesReducer, {
  addNowPlayingMovies,
  addPopularMovies,
  addTrailerVideo,
  addTopRatedMovies,
  addUpcomingMovies,
  addTrendingMovies,
} from "../utils/moviesSlice";
import gptReducer, {
  toggleGptSearch,
  addGptMovieResult,
  setGptLoading,
  setGptError,
  clearGptResults,
} from "../utils/gptSlice";
import configReducer, { changeLanguage } from "../utils/configLanguage";
import watchlistReducer, {
  setWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  setWatchlistLoading,
  setWatchlistError,
  clearWatchlist,
} from "../utils/watchlistSlice";
import type { AppUser } from "../types/movie";

describe("userSlice", () => {
  it("should return initial state as null", () => {
    expect(userReducer(undefined, { type: "unknown" })).toBeNull();
  });

  it("should handle addUser", () => {
    const user: AppUser = {
      uid: "123",
      email: "test@test.com",
      displayName: "Test User",
      photoURL: "http://photo.url",
    };
    const state = userReducer(null, addUser(user));
    expect(state).toEqual(user);
  });

  it("should handle removeUser", () => {
    const initialState: AppUser = {
      uid: "123",
      email: "test@test.com",
      displayName: "Test User",
      photoURL: "http://photo.url",
    };
    const state = userReducer(initialState, removeUser());
    expect(state).toBeNull();
  });
});

describe("moviesSlice", () => {
  const initialState = {
    nowPlayingMovies: null,
    popularMovies: null,
    topRatedMovies: null,
    upcomingMovies: null,
    trendingMovies: null,
    trailerVideo: null,
  };

  it("should return initial state", () => {
    expect(moviesReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle addNowPlayingMovies", () => {
    const movies = [{ id: 1, title: "Test Movie" }] as any;
    const state = moviesReducer(initialState, addNowPlayingMovies(movies));
    expect(state.nowPlayingMovies).toEqual(movies);
    expect(state.popularMovies).toBeNull();
  });

  it("should handle addPopularMovies", () => {
    const movies = [{ id: 2, title: "Popular Movie" }] as any;
    const state = moviesReducer(initialState, addPopularMovies(movies));
    expect(state.popularMovies).toEqual(movies);
  });

  it("should handle addTopRatedMovies", () => {
    const movies = [{ id: 3, title: "Top Rated" }] as any;
    const state = moviesReducer(initialState, addTopRatedMovies(movies));
    expect(state.topRatedMovies).toEqual(movies);
  });

  it("should handle addUpcomingMovies", () => {
    const movies = [{ id: 4, title: "Upcoming" }] as any;
    const state = moviesReducer(initialState, addUpcomingMovies(movies));
    expect(state.upcomingMovies).toEqual(movies);
  });

  it("should handle addTrendingMovies", () => {
    const movies = [{ id: 5, title: "Trending" }] as any;
    const state = moviesReducer(initialState, addTrendingMovies(movies));
    expect(state.trendingMovies).toEqual(movies);
  });

  it("should handle addTrailerVideo", () => {
    const trailer = { id: "vid1", key: "abc123", type: "Trailer" } as any;
    const state = moviesReducer(initialState, addTrailerVideo(trailer));
    expect(state.trailerVideo).toEqual(trailer);
  });
});

describe("gptSlice", () => {
  const initialState = {
    showGptSearch: false,
    movieNames: null,
    movieResults: null,
    isLoading: false,
    error: null,
  };

  it("should return initial state", () => {
    expect(gptReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should toggle GPT search", () => {
    const state = gptReducer(initialState, toggleGptSearch());
    expect(state.showGptSearch).toBe(true);

    const state2 = gptReducer(state, toggleGptSearch());
    expect(state2.showGptSearch).toBe(false);
  });

  it("should handle addGptMovieResult", () => {
    const payload = {
      movieNames: ["Movie 1", "Movie 2"],
      movieResults: [[{ id: 1 }], [{ id: 2 }]] as any,
    };
    const state = gptReducer(initialState, addGptMovieResult(payload));
    expect(state.movieNames).toEqual(["Movie 1", "Movie 2"]);
    expect(state.movieResults).toHaveLength(2);
  });

  it("should handle setGptLoading", () => {
    const state = gptReducer(initialState, setGptLoading(true));
    expect(state.isLoading).toBe(true);
  });

  it("should handle setGptError", () => {
    const state = gptReducer(initialState, setGptError("API Error"));
    expect(state.error).toBe("API Error");
  });

  it("should handle clearGptResults", () => {
    const stateWithResults = {
      ...initialState,
      movieNames: ["Movie 1"],
      movieResults: [[{ id: 1 }]] as any,
      error: "Some error",
    };
    const state = gptReducer(stateWithResults, clearGptResults());
    expect(state.movieNames).toBeNull();
    expect(state.movieResults).toBeNull();
    expect(state.error).toBeNull();
  });
});

describe("configLanguageSlice", () => {
  it("should return initial state with 'en'", () => {
    const state = configReducer(undefined, { type: "unknown" });
    expect(state.language).toBe("en");
  });

  it("should handle changeLanguage", () => {
    const state = configReducer({ language: "en" }, changeLanguage("hi"));
    expect(state.language).toBe("hi");
  });

  it("should switch between multiple languages", () => {
    let state = configReducer({ language: "en" }, changeLanguage("es"));
    expect(state.language).toBe("es");

    state = configReducer(state, changeLanguage("hi"));
    expect(state.language).toBe("hi");
  });
});

describe("watchlistSlice", () => {
  const initialState = {
    movies: [],
    isLoading: false,
    error: null,
  };

  it("should return initial state", () => {
    expect(watchlistReducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("should handle setWatchlist", () => {
    const movies = [{ id: 1, title: "Movie 1", addedAt: "2024-01-01" }] as any;
    const state = watchlistReducer(initialState, setWatchlist(movies));
    expect(state.movies).toEqual(movies);
    expect(state.isLoading).toBe(false);
  });

  it("should handle addToWatchlist", () => {
    const movie = { id: 1, title: "Movie 1", addedAt: "2024-01-01" } as any;
    const state = watchlistReducer(initialState, addToWatchlist(movie));
    expect(state.movies).toHaveLength(1);
    expect(state.movies[0].title).toBe("Movie 1");
  });

  it("should not add duplicate to watchlist", () => {
    const movie = { id: 1, title: "Movie 1", addedAt: "2024-01-01" } as any;
    const stateWithMovie = { ...initialState, movies: [movie] };
    const state = watchlistReducer(stateWithMovie, addToWatchlist(movie));
    expect(state.movies).toHaveLength(1);
  });

  it("should handle removeFromWatchlist", () => {
    const stateWithMovie = {
      ...initialState,
      movies: [{ id: 1, title: "Movie 1" }, { id: 2, title: "Movie 2" }] as any,
    };
    const state = watchlistReducer(stateWithMovie, removeFromWatchlist(1));
    expect(state.movies).toHaveLength(1);
    expect(state.movies[0].id).toBe(2);
  });

  it("should handle setWatchlistLoading", () => {
    const state = watchlistReducer(initialState, setWatchlistLoading(true));
    expect(state.isLoading).toBe(true);
  });

  it("should handle setWatchlistError", () => {
    const state = watchlistReducer(
      initialState,
      setWatchlistError("Load failed")
    );
    expect(state.error).toBe("Load failed");
    expect(state.isLoading).toBe(false);
  });

  it("should handle clearWatchlist", () => {
    const stateWithData = {
      movies: [{ id: 1 }] as any,
      isLoading: false,
      error: "some error",
    };
    const state = watchlistReducer(stateWithData, clearWatchlist());
    expect(state.movies).toHaveLength(0);
    expect(state.error).toBeNull();
  });
});
