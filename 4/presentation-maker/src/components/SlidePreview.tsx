import type { CSSProperties, MouseEvent, RefObject } from 'react';
import type { Slide } from '../types/slide.js';
import type { ObjectDragPreview, ObjectResizePreview } from '../types/interaction.js';
import { SlideObject } from './SlideObject.js';
import styles from './SlidePreview.module.css';

type SlidePreviewProps = {
  slide: Slide;
  selectedIds?: string[];
  containerRef?: RefObject<HTMLDivElement | null>;
  dragPreview?: ObjectDragPreview | null;
  resizePreview?: ObjectResizePreview | null;
  onObjectClick?: (objectId: string, event: MouseEvent<HTMLElement>) => void;
  onObjectMouseDown?: (objectId: string, event: MouseEvent<HTMLElement>) => void;
  onObjectResizeMouseDown?: (objectId: string, event: MouseEvent<HTMLElement>) => void;
  onContainerClick?: () => void;
};

function getBackgroundStyle(slide: Slide): CSSProperties {
  const bg = slide.background;

  switch (bg.type) {
    case 'color':
      return { backgroundColor: bg.color };
    case 'image':
      return {
        backgroundImage: `url(${bg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    case 'gradient':
      return {
        backgroundImage: `linear-gradient(${bg.angle ?? 0}deg, ${bg.colors.join(', ')})`,
      };
    case 'none':
    default:
      return {};
  }
}

function SlidePreview({
  slide,
  selectedIds = [],
  containerRef,
  dragPreview,
  resizePreview,
  onObjectClick,
  onObjectMouseDown,
  onObjectResizeMouseDown,
  onContainerClick,
}: SlidePreviewProps) {
  const handleContainerClick = () => {
    onContainerClick?.();
  };

  return (
    <div
      ref={containerRef}
      className={styles.slide}
      style={getBackgroundStyle(slide)}
      onClick={handleContainerClick}
    >
      {slide.objects.map((obj) => (
        <SlideObject
          key={obj.id}
          object={obj}
          selected={selectedIds.includes(obj.id)}
          dragOffset={
            dragPreview?.objectIds.includes(obj.id)
              ? { dx: dragPreview.dx, dy: dragPreview.dy }
              : undefined
          }
          sizeOverride={
            resizePreview?.objectId === obj.id
              ? { width: resizePreview.width, height: resizePreview.height }
              : undefined
          }
          onClick={onObjectClick}
          onMouseDown={onObjectMouseDown}
          onResizeMouseDown={onObjectResizeMouseDown}
        />
      ))}
    </div>
  );
}

export { SlidePreview };