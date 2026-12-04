import type { MouseEvent } from 'react';
import type { SlideObject as SlideObjectType } from '../types/objects';
import type { ObjectDragPreview, ObjectResizePreview } from '../types/interaction';
import styles from './SlideObject.module.css';

type Props = {
  object: SlideObjectType;
  isSelected: boolean;
  dragPreview: ObjectDragPreview | null;
  resizePreview: ObjectResizePreview | null;
  onMouseDown: (id: string, e: MouseEvent) => void;
  onResizeMouseDown: (id: string, e: MouseEvent) => void;
};

function SlideObject({ object, isSelected, dragPreview, resizePreview, onMouseDown, onResizeMouseDown }: Props) {
  let x = object.x;
  let y = object.y;
  let width = object.width;
  let height = object.height;

  if (dragPreview && dragPreview.objectIds.includes(object.id)) {
    x += dragPreview.dx;
    y += dragPreview.dy;
  }

  if (resizePreview && resizePreview.objectId === object.id) {
    width = resizePreview.width;
    height = resizePreview.height;
  }

  const style = {
    left: x,
    top: y,
    width,
    height,
  };

  return (
    <div
      className={`${styles.wrapper} ${isSelected ? styles.selected : ''}`}
      style={style}
      onMouseDown={(e) => onMouseDown(object.id, e)}
    >
      {object.type === 'text' ? (
        <div
          className={styles.text}
          style={{
            fontFamily: object.fontFamily,
            fontSize: object.fontSize,
            color: object.fontColor,
          }}
        >
          {object.content}
        </div>
      ) : (
        <img className={styles.image} src={object.url} alt="" draggable={false} />
      )}

      {isSelected && (
        <div
          className={styles.handle}
          onMouseDown={(e) => {
            e.stopPropagation();
            onResizeMouseDown(object.id, e);
          }}
        />
      )}
    </div>
  );
}

export { SlideObject };