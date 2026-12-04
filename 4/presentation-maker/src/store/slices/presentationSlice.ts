import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation';
import {
  updatePresentationName as updateNameFn,
} from '../../functions/presentation';
import {
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  duplicateSlide as duplicateSlideFn,
  setBackgroundColor as setBgColorFn,
  setBackgroundImage as setBgImageFn,
  setBackgroundGradient as setBgGradientFn,
  clearBackground as clearBgFn,
} from '../../functions/slide';
import {
  addText as addTextFn,
  addImage as addImageFn,
  removeObjects as removeObjectsFn,
  moveObjects as moveObjectsFn,
  resizeObjects as resizeObjectsFn,
  updateTextStyle as updateTextStyleFn,
} from '../../functions/objects';

export interface PresentationState {
  presentation: Presentation | null;
  activeSlideId: string | null;
  selectedObjectIds: string[];
  canUndo: boolean;
  canRedo: boolean;
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  activeSlideId: null,
  selectedObjectIds: [],
  canUndo: false,
  canRedo: false,
  isPreviewMode: false,
};

const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.activeSlideId = action.payload.activeSlideId || action.payload.slides[0]?.id || null;
      state.selectedObjectIds = [];
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      state.activeSlideId = action.payload;
      state.selectedObjectIds = [];
    },
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) {
        state.selectedObjectIds.push(action.payload);
      } else {
        state.selectedObjectIds.splice(index, 1);
      }
    },
    setSelectedObjects: (state, action: PayloadAction<string[]>) => {
      state.selectedObjectIds = action.payload;
    },
    clearSelection: (state) => {
      state.selectedObjectIds = [];
    },
    setCanUndo: (state, action: PayloadAction<boolean>) => {
      state.canUndo = action.payload;
    },
    setCanRedo: (state, action: PayloadAction<boolean>) => {
      state.canRedo = action.payload;
    },
    setPreviewMode: (state, action: PayloadAction<boolean>) => {
      state.isPreviewMode = action.payload;
    },

    updatePresentationName: (state, action: PayloadAction<string>) => {
      if (!state.presentation) return;
      state.presentation = updateNameFn(state.presentation, action.payload);
    },
    addSlide: (state, action: PayloadAction<{ slideName?: string } | undefined>) => {
      if (!state.presentation) return;
      state.presentation = addSlideFn(state.presentation, action.payload?.slideName);
      state.activeSlideId = state.presentation.activeSlideId;
      state.selectedObjectIds = [];
    },
    removeSlides: (state, action: PayloadAction<{ slideIds: string[] }>) => {
      if (!state.presentation) return;
      state.presentation = removeSlidesFn(state.presentation, action.payload.slideIds);
      state.activeSlideId = state.presentation.activeSlideId;
      state.selectedObjectIds = [];
    },
    moveSlide: (state, action: PayloadAction<{ slideId: string; newIndex: number }>) => {
      if (!state.presentation) return;
      state.presentation = moveSlideFn(
        state.presentation,
        action.payload.slideId,
        action.payload.newIndex
      );
    },
    duplicateSlide: (state, action: PayloadAction<{ slideId: string }>) => {
      if (!state.presentation) return;
      state.presentation = duplicateSlideFn(state.presentation, action.payload.slideId);
      state.activeSlideId = state.presentation.activeSlideId;
      state.selectedObjectIds = [];
    },

    setBackgroundColor: (state, action: PayloadAction<{ slideId: string; color: string }>) => {
      if (!state.presentation) return;
      state.presentation = setBgColorFn(state.presentation, action.payload);
    },
    setBackgroundImage: (state, action: PayloadAction<{ slideId: string; src: string }>) => {
      if (!state.presentation) return;
      state.presentation = setBgImageFn(state.presentation, action.payload);
    },
    setBackgroundGradient: (
      state,
      action: PayloadAction<{
        slideId: string;
        colors: string[];
        angle: number;
        mode: 'linear' | 'radial';
      }>
    ) => {
      if (!state.presentation) return;
      state.presentation = setBgGradientFn(state.presentation, action.payload);
    },
    clearBackground: (state, action: PayloadAction<{ slideId: string }>) => {
      if (!state.presentation) return;
      state.presentation = clearBgFn(state.presentation, action.payload);
    },

    addText: (
      state,
      action: PayloadAction<{
        slideId: string;
        content: string;
        x: number;
        y: number;
        width: number;
        height: number;
        fontFamily: string;
        fontSize: number;
        fontColor: string;
      }>
    ) => {
      if (!state.presentation) return;
      state.presentation = addTextFn(state.presentation, action.payload);
    },
    addImage: (
      state,
      action: PayloadAction<{
        slideId: string;
        imageUrl: string;
        x: number;
        y: number;
        width: number;
        height: number;
      }>
    ) => {
      if (!state.presentation) return;
      state.presentation = addImageFn(state.presentation, action.payload);
    },
    removeObjects: (
      state,
      action: PayloadAction<{ slideId: string; objectIds: string[] }>
    ) => {
      if (!state.presentation) return;
      state.presentation = removeObjectsFn(state.presentation, action.payload);
      state.selectedObjectIds = [];
    },
    moveObjects: (
      state,
      action: PayloadAction<{ slideId: string; moves: { id: string; x: number; y: number }[] }>
    ) => {
      if (!state.presentation) return;
      state.presentation = moveObjectsFn(state.presentation, action.payload);
    },
    resizeObjects: (
      state,
      action: PayloadAction<{
        slideId: string;
        resizes: { id: string; width: number; height: number }[];
      }>
    ) => {
      if (!state.presentation) return;
      state.presentation = resizeObjectsFn(state.presentation, action.payload);
    },
    updateTextStyle: (
      state,
      action: PayloadAction<{
        slideId: string;
        objectId: string;
        fontFamily: string;
        fontSize: number;
        fontColor: string;
      }>
    ) => {
      if (!state.presentation) return;
      state.presentation = updateTextStyleFn(state.presentation, action.payload);
    },
  },
});

export const {
  setPresentation,
  setActiveSlide,
  toggleSelectObject,
  setSelectedObjects,
  clearSelection,
  setCanUndo,
  setCanRedo,
  setPreviewMode,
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
} = presentationSlice.actions;

export default presentationSlice.reducer;