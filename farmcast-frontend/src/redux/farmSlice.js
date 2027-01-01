import { createSlice } from "@reduxjs/toolkit";

export const farmSlice = createSlice({
  name: "farmslice",
  initialState: {
    profile: null,
    savedDates: [],
    loaded: false,
  },

  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },

    setSavedDates: (state, action) => {
      state.savedDates = action.payload;
      state.loaded = true;
    },

    addSavedDate: (state, action) => {
      state.savedDates.push(action.payload);

      state.savedDates.sort((a, b) => a.date.localeCompare(b.date));
    },

    updateSavedDate: (state, action) => {
      const index = state.savedDates.findIndex(
        (d) => d._id === action.payload._id,
      );
      if (index !== -1) {
        state.savedDates.splice(index, 1, action.payload);
      }
    },

    removeSavedDate: (state, action) => {
      state.savedDates = state.savedDates.filter(
        (d) => d._id !== action.payload,
      );
    },

    clearFarm: (state) => {
      state.profile = null;
      state.savedDates = [];
      state.loaded = false;
    },
  },
});

export default farmSlice.reducer;

export const {
  setProfile,
  setSavedDates,
  addSavedDate,
  updateSavedDate,
  removeSavedDate,
  clearFarm,
} = farmSlice.actions;
