import { createSlice } from "@reduxjs/toolkit";

/**
 * Global UI state — things that several components care about and that don't
 * belong to any single page (filters, drawers, etc).
 */
const initialState = {
  courtCategory: "all", // active filter on the courts page
  mobileSidebarOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setCourtCategory(state, action) {
      state.courtCategory = action.payload;
    },
    toggleSidebar(state) {
      state.mobileSidebarOpen = !state.mobileSidebarOpen;
    },
    setSidebar(state, action) {
      state.mobileSidebarOpen = action.payload;
    },
  },
});

export const { setCourtCategory, toggleSidebar, setSidebar } = uiSlice.actions;

export const selectCourtCategory = (state) => state.ui.courtCategory;
export const selectSidebarOpen = (state) => state.ui.mobileSidebarOpen;

export default uiSlice.reducer;
