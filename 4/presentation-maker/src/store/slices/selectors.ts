import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../index.js';
import type { Slide } from '../../types/slide.js';

export const getPresentation = (state: RootState) => state.presentation.presentation;

export const getSelectedObjectIds = (state: RootState) =>
  state.presentation.selectedObjectIds;

export const getIsPreviewMode = (state: RootState) => state.presentation.isPreviewMode;

export const getActiveSlide = (state: RootState): Slide | null => {
  const presentation = state.presentation.presentation;
  if (!presentation) return null;
  return presentation.slides.find((s) => s.id === presentation.activeSlideId) ?? null;
};

export const getSelectedObjects = createSelector(
  [getActiveSlide, getSelectedObjectIds],
  (slide, selectedIds) =>
    slide ? slide.objects.filter((obj) => selectedIds.includes(obj.id)) : []
);

export const getCanUndo = (state: RootState) => state.history.past.length > 0;
export const getCanRedo = (state: RootState) => state.history.future.length > 0;
