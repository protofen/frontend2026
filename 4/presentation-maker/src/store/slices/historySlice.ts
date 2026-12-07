import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation.js';
import { setPresentation } from './presentationSlice.js';

const MAX_HISTORY_LENGTH = 100;

export interface HistoryState {
  past: Presentation[];
  future: Presentation[];
}

const initialState: HistoryState = {
  past: [],
  future: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    pushHistory: (state, action: PayloadAction<Presentation>) => {
      state.past.push(action.payload);
      if (state.past.length > MAX_HISTORY_LENGTH) {
        state.past.shift();
      }
      state.future = [];
    },
    undo: (state, action: PayloadAction<Presentation>) => {
      if (state.past.length === 0) return;
      state.past.pop();
      state.future.unshift(action.payload);
    },
    redo: (state, action: PayloadAction<Presentation>) => {
      if (state.future.length === 0) return;
      state.future.shift();
      state.past.push(action.payload);
    },
    clearHistory: (state) => {
      state.past = [];
      state.future = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(setPresentation, () => initialState);
  },
});

export const { pushHistory, undo, redo, clearHistory } = historySlice.actions;
export default historySlice.reducer;
