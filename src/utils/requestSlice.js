import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({
  name: "requests",
  initialState: null, // null = not loaded
  reducers: {
    setRequests: (state, action) => {
      return action.payload;
    },
    removeRequest: (state, action) => {
      if (!state) return state;
      return state.filter(
        (req) => req._id !== action.payload
      );
    },
  },
});

export const { setRequests, removeRequest } = requestSlice.actions;
export default requestSlice.reducer;
