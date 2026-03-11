import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, UserSession } from "../types/auth.types";

const initialState: AuthState = {
  status: "checking",
  session: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<UserSession | null>) => {
      state.session = action.payload;
      state.status = action.payload ? "authenticated" : "unauthenticated";
    },
    clearSession: (state) => {
      state.session = null;
      state.status = "unauthenticated";
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
