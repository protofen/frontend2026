import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { useSelector } from 'react-redux';
import type { TextObject } from '../types/objects.js';
import { useAppDispatch } from '../store/hooks.js';
import {
  clearSelection,
  removeObjects,
  selectObject,
  toggleSelectObject,
} from '../store/slices/presentationSlice.js';
import { getActiveSlide, getSelectedObjectIds } from '../store/slices/selectors.js';
import { useClickSuppression } from '../hooks/useClickSuppression.js';
import { useObjectDrag } from '../hooks/useObjectDrag.js';
import { useObjectResize } from '../hooks/useObjectResize.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import { TextStylePanel } from './TextStylePanel.js';
import styles from './Workspace.module.css';

function Workspace() {
  const dispatch = useAppDispatch();
  const activeSlide = useSelector(getActiveSlide);
  const selectedIds = useSelector(getSelectedObjectIds);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { suppressNextClick, consumeSuppressedClick } = useClickSuppression();
  const { onObjectMouseDown, dragPreview } = useObjectDrag({
    slide: activeSlide ?? undefined,
    selectedIds,
    containerRef,
    onDragEnd: suppressNextClick,
  });
  const { onObjectResizeMouseDown, resizePreview } = useObjectResize({
    slide: activeSlide ?? undefined,
    containerRef,
    onResizeEnd: suppressNextClick,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      if (selectedIds.length === 0) return;
      if (!activeSlide) return;

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;

      event.preventDefault();
      dispatch(
        removeObjects({
          slideId: activeSlide.id,
          objectIds: selectedIds,
        })
      );
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIds, activeSlide, dispatch]);

  const handleObjectClick = (objectId: string, event: MouseEvent<HTMLElement>) => {
    if (consumeSuppressedClick()) return;

    if (event.shiftKey) {
      dispatch(toggleSelectObject(objectId));
    } else {
      dispatch(selectObject(objectId));
    }
  };

  const handleContainerClick = () => {
    if (consumeSuppressedClick()) return;
    dispatch(clearSelection());
  };

  if (!activeSlide) {
    return <div className={styles.workspace}>Нет активного слайда</div>;
  }

  const selectedObject =
    selectedIds.length === 1
      ? activeSlide.objects.find((obj) => obj.id === selectedIds[0])
      : undefined;

  const textObject: TextObject | null =
    selectedObject && selectedObject.type === 'text' ? selectedObject : null;

  const hasSelection = selectedIds.length > 0;

  return (
    <div className={styles.workspace}>
      <div className={styles.canvas}>
        <SlidePreview
          slide={activeSlide}
          selectedIds={selectedIds}
          containerRef={containerRef}
          dragPreview={dragPreview}
          resizePreview={resizePreview}
          onObjectClick={handleObjectClick}
          onObjectMouseDown={onObjectMouseDown}
          onObjectResizeMouseDown={onObjectResizeMouseDown}
          onContainerClick={handleContainerClick}
        />
      </div>
      {textObject ? (
        <TextStylePanel slideId={activeSlide.id} object={textObject} />
      ) : (
        <SlideProperties slide={activeSlide} hasSelection={hasSelection} />
      )}
    </div>
  );
}

export { Workspace };
