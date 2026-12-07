import { configureStore, type ThunkAction, type UnknownAction } from '@reduxjs/toolkit';
import presentationReducer from './slices/presentationSlice.js';
import historyReducer from './slices/historySlice.js';
import { historyListener } from './historyMiddleware.js';

export const store = configureStore({
  reducer: {
    presentation: presentationReducer,
    history: historyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(historyListener.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<R = void> = ThunkAction<R, RootState, unknown, UnknownAction>;
