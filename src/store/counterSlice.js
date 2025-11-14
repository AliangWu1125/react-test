// initialState：放初始值（例如 { count:0, isClickDisabled:false }）
// reducers：定義能改變 state 的函式（例如 increment, clear, toggle）
// createSlice 會自動幫你產生對應的 actions（你會 export const { increment, clear, toggle }）
// Redux Toolkit 之所以方便，是因為內部用 Immer，你在 reducer 裡可直接改 state（看起來像可變），實際上仍保持不可變性
// 如果你想再確認 counterSlice.js 應該長什麼，可以檢查是否有：
// initialState 包含 count 與 isClickDisabled
// reducers 包含 increment、clear、toggle（且在 increment / clear 裡有檢查 isClickDisabled）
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
