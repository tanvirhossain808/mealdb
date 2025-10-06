// store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import rootApiSlice from "./api.slice";
import userReducer from "./users";

const rootReducer = combineReducers({
  [rootApiSlice.reducerPath]: rootApiSlice.reducer,
  user: userReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(rootApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
