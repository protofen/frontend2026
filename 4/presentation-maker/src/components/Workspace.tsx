import { useRef } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { removeObjects, clearSelection } from '../store/slices/presentationSlice';
import { useObjectDrag } from '../hooks/useObjectDrag';
import { useObjectResize } from '../hooks/useObjectResize';
import { useClickSuppression } from '../hooks/useClickSuppression';
import { SlideObject } from './SlideObject';
import { SlideProperties } from './SlideProperties';
import { TextStylePanel } from './TextStylePanel';
import styles from './Workspace.module.css';

function Workspace() {
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const activeSlideId = useSelector((state: RootState) => state.presentation.activeSlideId);
  const selectedIds = useSelector((state: RootState) => state.presentation.selectedObjectIds);
  const dispatch = useAppDispatch();

  const containerRef = useRef<HTMLDivElement>(null);
  const { suppressNextClick, consumeSuppressedClick } = useClickSuppression();

  const slide = presentation?.slides.find((s) => s.id === activeSlideId);

  const { onObjectMouseDown, dragPreview } = useObjectDrag({
    slide,
    selectedIds,
    containerRef,
    onDragEnd: suppressNextClick,
  });

  const { onObjectResizeMouseDown, resizePreview } = useObjectResize({
    slide,
    containerRef,
    onResizeEnd: suppressNextClick,
  });

  if (!presentation || !slide) {
    return <div className={styles.workspace}>Нет активного слайда</div>;
  }

  const handleCanvasClick = () => {
    if (consumeSuppressedClick()) return;
    dispatch(clearSelection());
  };

  const handleDelete = () => {
    if (selectedIds.length > 0) {
      dispatch(removeObjects({ slideId: slide.id, objectIds: selectedIds }));
    }
  };

  const isTextSelected = slide.objects.some(
    (obj) => obj.type === 'text' && selectedIds.includes(obj.id)
  );

  return (
    <div className={styles.workspace}>
      <div className={styles.canvas} ref={containerRef} onClick={handleCanvasClick}>
        <div style={{ position: 'relative', width: 800, height: 600, backgroundColor: '#fff', overflow: 'hidden' }}>
          {slide.objects.map((obj) => (
            <SlideObject
              key={obj.id}
              object={obj}
              isSelected={selectedIds.includes(obj.id)}
              dragPreview={dragPreview}
              resizePreview={resizePreview}
              onMouseDown={onObjectMouseDown}
              onResizeMouseDown={onObjectResizeMouseDown}
            />
          ))}
        </div>
      </div>
      {selectedIds.length > 0 ? (
        isTextSelected ? (
          <TextStylePanel slideId={slide.id} objectId={selectedIds[0]} onDelete={handleDelete} />
        ) : (
          <div style={{ width: 220, padding: 12, borderLeft: '1px solid #ccc' }}>
            <button onClick={handleDelete}>Удалить</button>
          </div>
        )
      ) : (
        <SlideProperties slideId={slide.id} />
      )}
    </div>
  );
}

export { Workspace };