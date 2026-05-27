import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AppUser } from "../types/movie";

const userSlice = createSlice({
  name: "user",
  initialState: null as AppUser | null,
  reducers: {
    addUser: (_state, action: PayloadAction<AppUser>) => {
      return action.payload;
    },
    removeUser: () => {
      return null;
    },
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;
