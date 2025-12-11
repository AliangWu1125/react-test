import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0,
    isClickDisabled: false,
  },
  reducers: {
    increment: (state) => {
      if (!state.isClickDisabled) state.count += 1;
    },
    clear: (state) => {
      if (!state.isClickDisabled) state.count = 0;
    },
    toggle: (state) => {
      state.isClickDisabled = !state.isClickDisabled;
    },
  },
});
export const { increment, clear, toggle } = counterSlice.actions;
export default counterSlice.reducer;
