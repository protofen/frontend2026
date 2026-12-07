import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation.js';
import { updatePresentationName as updateNameFn } from '../../functions/presentation.js';
import {
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  setActiveSlide as setActiveSlideFn,
  duplicateSlide as duplicateSlideFn,
  setBackgroundColor as setBgColorFn,
  setBackgroundImage as setBgImageFn,
  setBackgroundGradient as setBgGradientFn,
  clearBackground as clearBgFn,
} from '../../functions/slide.js';
import {
  addText as addTextFn,
  addImage as addImageFn,
  removeObjects as removeObjectsFn,
  moveObjects as moveObjectsFn,
  resizeObjects as resizeObjectsFn,
  updateTextStyle as updateTextStyleFn,
} from '../../functions/objects.js';

export interface PresentationState {
  presentation: Presentation | null;
  selectedObjectIds: string[];
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  selectedObjectIds: [],
  isPreviewMode: false,
};

function applyModifier(
  state: PresentationState,
  modifier: (presentation: Presentation) => Presentation
): void {
  if (!state.presentation) return;
  const prevActiveSlideId = state.presentation.activeSlideId;
  state.presentation = modifier(state.presentation);
  if (state.presentation.activeSlideId !== prevActiveSlideId) {
    state.selectedObjectIds = [];
  }
}

const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.selectedObjectIds = [];
    },
    restorePresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.selectedObjectIds = [];
    },
    setPreviewMode: (state, action: PayloadAction<boolean>) => {
      state.isPreviewMode = action.payload;
    },

    selectObject: (state, action: PayloadAction<string>) => {
      state.selectedObjectIds = [action.payload];
    },
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) {
        state.selectedObjectIds.push(action.payload);
      } else {
        state.selectedObjectIds.splice(index, 1);
      }
    },
    clearSelection: (state) => {
      state.selectedObjectIds = [];
    },

    updatePresentationName: (state, action: PayloadAction<string>) => {
      applyModifier(state, (p) => updateNameFn(p, action.payload));
    },
    addSlide: (state, action: PayloadAction<{ slideName?: string }>) => {
      applyModifier(state, (p) => addSlideFn(p, action.payload.slideName));
    },
    removeSlides: (state, action: PayloadAction<{ slideIds: string[] }>) => {
      applyModifier(state, (p) => removeSlidesFn(p, action.payload.slideIds));
    },
    moveSlide: (state, action: PayloadAction<{ slideId: string; newIndex: number }>) => {
      applyModifier(state, (p) =>
        moveSlideFn(p, action.payload.slideId, action.payload.newIndex)
      );
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      applyModifier(state, (p) => setActiveSlideFn(p, action.payload));
    },
    duplicateSlide: (state, action: PayloadAction<{ slideId: string }>) => {
      applyModifier(state, (p) => duplicateSlideFn(p, action.payload.slideId));
    },

    setBackgroundColor: (
      state,
      action: PayloadAction<Parameters<typeof setBgColorFn>[1]>
    ) => {
      applyModifier(state, (p) => setBgColorFn(p, action.payload));
    },
    setBackgroundImage: (
      state,
      action: PayloadAction<Parameters<typeof setBgImageFn>[1]>
    ) => {
      applyModifier(state, (p) => setBgImageFn(p, action.payload));
    },
    setBackgroundGradient: (
      state,
      action: PayloadAction<Parameters<typeof setBgGradientFn>[1]>
    ) => {
      applyModifier(state, (p) => setBgGradientFn(p, action.payload));
    },
    clearBackground: (
      state,
      action: PayloadAction<Parameters<typeof clearBgFn>[1]>
    ) => {
      applyModifier(state, (p) => clearBgFn(p, action.payload));
    },

    addText: (state, action: PayloadAction<Parameters<typeof addTextFn>[1]>) => {
      applyModifier(state, (p) => addTextFn(p, action.payload));
    },
    addImage: (state, action: PayloadAction<Parameters<typeof addImageFn>[1]>) => {
      applyModifier(state, (p) => addImageFn(p, action.payload));
    },
    removeObjects: (
      state,
      action: PayloadAction<Parameters<typeof removeObjectsFn>[1]>
    ) => {
      applyModifier(state, (p) => removeObjectsFn(p, action.payload));
      const removed = new Set(action.payload.objectIds);
      state.selectedObjectIds = state.selectedObjectIds.filter((id) => !removed.has(id));
    },
    moveObjects: (
      state,
      action: PayloadAction<Parameters<typeof moveObjectsFn>[1]>
    ) => {
      applyModifier(state, (p) => moveObjectsFn(p, action.payload));
    },
    resizeObjects: (
      state,
      action: PayloadAction<Parameters<typeof resizeObjectsFn>[1]>
    ) => {
      applyModifier(state, (p) => resizeObjectsFn(p, action.payload));
    },
    updateTextStyle: (
      state,
      action: PayloadAction<Parameters<typeof updateTextStyleFn>[1]>
    ) => {
      applyModifier(state, (p) => updateTextStyleFn(p, action.payload));
    },
  },
});

export const {
  setPresentation,
  restorePresentation,
  setPreviewMode,
  selectObject,
  toggleSelectObject,
  clearSelection,
  updatePresentationName,
  addSlide,
  removeSlides,
  moveSlide,
  setActiveSlide,
  duplicateSlide,
  setBackgroundColor,
  setBackgroundImage,
  setBackgroundGradient,
  clearBackground,
  addText,
  addImage,
  removeObjects,
  moveObjects,
  resizeObjects,
  updateTextStyle,
} = presentationSlice.actions;

export const undoableActions = [
  updatePresentationName,
  addSlide,
  removeSlides,
  moveSlide,
  duplicateSlide,
  setBackgroundColor,
  setBackgroundImage,
  setBackgroundGradient,
  clearBackground,
  addText,
  addImage,
  removeObjects,
  moveObjects,
  resizeObjects,
  updateTextStyle,
];

export default presentationSlice.reducer;
