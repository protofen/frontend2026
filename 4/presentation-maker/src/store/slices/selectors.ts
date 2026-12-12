import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../index.js';
import type { Slide } from '../../types/slide.js';

const emptySlides: Slide[] = [];

export const getPresentation = (state: RootState) => state.presentation.presentation;

export const getSlides = (state: RootState) =>
  state.presentation.presentation?.slides ?? emptySlides;

export const getActiveSlideId = (state: RootState) =>
  state.presentation.presentation?.activeSlideId ?? null;

export const getSelectedObjectIds = (state: RootState) =>
  state.presentation.selectedObjectIds;

export const getHasSelection = (state: RootState) =>
  state.presentation.selectedObjectIds.length > 0;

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

export const getSelectedTextObject = createSelector([getSelectedObjects], (objects) => {
  if (objects.length !== 1) return null;
  const object = objects[0];
  return object.type === 'text' ? object : null;
});

export const getCanUndo = (state: RootState) => state.history.past.length > 0;
export const getCanRedo = (state: RootState) => state.history.future.length > 0;