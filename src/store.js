import { configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage/session";
import likeReducer from "./likeSlice";

import {
  persistReducer,
  persistStore,
} from "redux-persist";

const persistConfig = {
  key: "likes",
  storage,
};

const persistedReducer = persistReducer(
  persistConfig,
  likeReducer
);

const store = configureStore({
  reducer: {
    likes: persistedReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export default store;

// const data = likereducer {reducer,aar}
