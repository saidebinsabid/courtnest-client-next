import { createSlice } from "@reduxjs/toolkit";

/**
 * Global auth state. Only serializable fields of the Firebase user are kept
 * here — the live Firebase user (with its methods) stays inside AuthProvider.
 */
const initialState = {
  user: null, // { uid, email, displayName, photoURL }
  role: null, // "user" | "member" | "admin"
  loading: true, // resolving the initial auth state
  roleLoading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    setRole(state, action) {
      state.role = action.payload;
    },
    setAuthLoading(state, action) {
      state.loading = action.payload;
    },
    setRoleLoading(state, action) {
      state.roleLoading = action.payload;
    },
    clearAuth(state) {
      state.user = null;
      state.role = null;
      state.loading = false;
      state.roleLoading = false;
    },
  },
});

export const {
  setUser,
  setRole,
  setAuthLoading,
  setRoleLoading,
  clearAuth,
} = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectRole = (state) => state.auth.role;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectRoleLoading = (state) => state.auth.roleLoading;

export default authSlice.reducer;
