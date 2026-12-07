import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { undoableActions } from './slices/presentationSlice.js';
import { pushHistory } from './slices/historySlice.js';
import type { RootState } from './index.js';

export const historyListener = createListenerMiddleware();

historyListener.startListening({
  matcher: isAnyOf(...undoableActions),
  effect: (_action, listenerApi) => {
    const before = (listenerApi.getOriginalState() as RootState).presentation.presentation;
    const after = (listenerApi.getState() as RootState).presentation.presentation;
    if (before && before !== after) {
      listenerApi.dispatch(pushHistory(before));
    }
  },
});
