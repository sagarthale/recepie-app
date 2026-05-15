import { createSlice } from "@reduxjs/toolkit";

const likeSlice = createSlice({
  name: "likes",

  initialState: {
    likes: {},
  },

  reducers: {
    toggleLike: (state, action) => {
      state.likes[action.payload] =
        !state.likes[action.payload];
    },
  },
});

export const { toggleLike } = likeSlice.actions;

export default likeSlice.reducer;