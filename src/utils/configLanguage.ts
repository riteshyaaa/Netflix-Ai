import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ConfigState {
  language: string;
}

const initialState: ConfigState = {
  language: "en",
};

const configLanguageSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    changeLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
  },
});

export const { changeLanguage } = configLanguageSlice.actions;
export default configLanguageSlice.reducer;
