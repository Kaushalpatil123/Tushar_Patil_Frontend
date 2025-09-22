// src/redux/chatSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import config from "../../config/api";

const API_URL = `${config.backendUrl}/api/chat`;
// Async thunk for calling backend API
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (query, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, { query });
      return response.data.message;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || "Something went wrong");
    }
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [], // { sender: "user" | "bot", text: string }
    loading: false,
    error: null,
  },
  reducers: {
    clearChat: (state) => {
      state.messages = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        // Push user message to chat
        state.messages.push({ sender: "user", text: action.meta.arg });
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        // Push bot response
        state.messages.push({ sender: "bot", text: action.payload });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;
