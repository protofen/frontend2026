import { configureStore } from '@reduxjs/toolkit';
import presentationReducer, { setPresentation } from './slices/presentationSlice';
import historyReducer, { pushHistory } from './slices/historySlice';

export const store = configureStore({
  reducer: {
    presentation: presentationReducer,
    history: historyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat((storeApi) => (next) => (action) => {
      const stateBefore = storeApi.getState().presentation.presentation;
      const result = next(action);
      const stateAfter = storeApi.getState().presentation.presentation;

      if (
        stateAfter !== stateBefore &&
        stateBefore !== null &&
        !action.type.startsWith('history/')
      ) {
        storeApi.dispatch(pushHistory(stateBefore));
      }

      return result;
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;