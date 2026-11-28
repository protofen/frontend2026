import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Presentation } from '../types/presentation.js';
import type { TextObject } from '../types/objects.js';
import { dispatch } from '../editor.js';
import { removeObjects } from '../functions/objects.js';
import { useClickSuppression } from '../hooks/useClickSuppression.js';
import { useObjectDrag } from '../hooks/useObjectDrag.js';
import { useObjectResize } from '../hooks/useObjectResize.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import { TextStylePanel } from './TextStylePanel.js';
import styles from './Workspace.module.css';

type WorkspaceProps = {
  presentation: Presentation;
};

function Workspace({ presentation }: WorkspaceProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeSlideId = presentation.activeSlideId;
  const activeSlide = presentation.slides.find((slide) => slide.id === activeSlideId);

  const { suppressNextClick, consumeSuppressedClick } = useClickSuppression();
  const { onObjectMouseDown, dragPreview } = useObjectDrag({
    slide: activeSlide,
    selectedIds,
    containerRef,
    onDragEnd: suppressNextClick,
  });
  const { onObjectResizeMouseDown, resizePreview } = useObjectResize({
    slide: activeSlide,
    containerRef,
    onResizeEnd: suppressNextClick,
  });

  useEffect(() => {
    setSelectedIds([]);
  }, [activeSlideId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      if (selectedIds.length === 0) return;
      if (!activeSlide) return;

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;

      event.preventDefault();
      dispatch(removeObjects, {
        slideId: activeSlide.id,
        objectIds: selectedIds,
      });
      setSelectedIds([]);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIds, activeSlide]);

  const handleObjectClick = (objectId: string, event: MouseEvent<HTMLElement>) => {
    if (consumeSuppressedClick()) return;

    if (event.shiftKey) {
      setSelectedIds((prev) =>
        prev.includes(objectId)
          ? prev.filter((id) => id !== objectId)
          : [...prev, objectId]
      );
    } else {
      setSelectedIds([objectId]);
    }
  };

  const handleContainerClick = () => {
    if (consumeSuppressedClick()) return;
    setSelectedIds([]);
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
