import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { WatchlistMovie } from "../types/movie";

interface WatchlistState {
  movies: WatchlistMovie[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WatchlistState = {
  movies: [],
  isLoading: false,
  error: null,
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    setWatchlist: (state, action: PayloadAction<WatchlistMovie[]>) => {
      state.movies = action.payload;
      state.isLoading = false;
    },
    addToWatchlist: (state, action: PayloadAction<WatchlistMovie>) => {
      const exists = state.movies.find((m) => m.id === action.payload.id);
      if (!exists) {
        state.movies.push(action.payload);
      }
    },
    removeFromWatchlist: (state, action: PayloadAction<number>) => {
      state.movies = state.movies.filter((m) => m.id !== action.payload);
    },
    setWatchlistLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setWatchlistError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearWatchlist: (state) => {
      state.movies = [];
      state.error = null;
    },
  },
});

export const {
  setWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  setWatchlistLoading,
  setWatchlistError,
  clearWatchlist,
} = watchlistSlice.actions;
export default watchlistSlice.reducer;
