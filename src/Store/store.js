// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./Slices/ChatSlice";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});
