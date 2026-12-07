import type { AppThunk } from './index.js';
import { restorePresentation } from './slices/presentationSlice.js';
import { undo, redo } from './slices/historySlice.js';

export const undoPresentation = (): AppThunk => (dispatch, getState) => {
  const { presentation, history } = getState();
  const current = presentation.presentation;
  const previous = history.past[history.past.length - 1];
  if (!current || !previous) return;

  dispatch(undo(current));
  dispatch(restorePresentation(previous));
};

export const redoPresentation = (): AppThunk => (dispatch, getState) => {
  const { presentation, history } = getState();
  const current = presentation.presentation;
  const next = history.future[0];
  if (!current || !next) return;

  dispatch(redo(current));
  dispatch(restorePresentation(next));
};
