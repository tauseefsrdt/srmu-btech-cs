import { configureStore } from '@reduxjs/toolkit';
import { RootReducer } from './root/RootReducer';

export const appStore = () =>
  configureStore({
    reducer: RootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });

export const store = appStore();

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppStore = ReturnType<typeof appStore>;
