import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "../types/movie";

interface GptState {
  showGptSearch: boolean;
  movieNames: string[] | null;
  movieResults: Movie[][] | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: GptState = {
  showGptSearch: false,
  movieNames: null,
  movieResults: null,
  isLoading: false,
  error: null,
};

const gptSlice = createSlice({
  name: "gpt",
  initialState,
  reducers: {
    toggleGptSearch: (state) => {
      state.showGptSearch = !state.showGptSearch;
    },
    addGptMovieResult: (
      state,
      action: PayloadAction<{ movieNames: string[]; movieResults: Movie[][] }>
    ) => {
      const { movieNames, movieResults } = action.payload;
      state.movieNames = movieNames;
      state.movieResults = movieResults;
    },
    setGptLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setGptError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearGptResults: (state) => {
      state.movieNames = null;
      state.movieResults = null;
      state.error = null;
    },
  },
});

export const {
  toggleGptSearch,
  addGptMovieResult,
  setGptLoading,
  setGptError,
  clearGptResults,
} = gptSlice.actions;
export default gptSlice.reducer;
