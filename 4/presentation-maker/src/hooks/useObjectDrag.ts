import { useRef, useState } from 'react';
import type { MouseEvent, RefObject } from 'react';
import type { Slide } from '../types/slide';
import type { ObjectDragPreview } from '../types/interaction';
import { moveObjects } from '../store/slices/presentationSlice';
import { useAppDispatch } from '../store/hooks';
import { usePointerDrag } from './usePointerDrag';

const DRAG_THRESHOLD = 5;

type UseObjectDragParams = {
  slide: Slide | undefined;
  selectedIds: string[];
  containerRef: RefObject<HTMLElement | null>;
  onDragEnd?: () => void;
};

type ObjectDrag = {
  onObjectMouseDown: (objectId: string, event: MouseEvent<HTMLElement>) => void;
  dragPreview: ObjectDragPreview | null;
};

type DragSession = {
  slideId: string;
  startPositions: Map<string, { x: number; y: number }>;
  dx: number;
  dy: number;
  moved: boolean;
};

function useObjectDrag({
  slide,
  selectedIds,
  containerRef,
  onDragEnd,
}: UseObjectDragParams): ObjectDrag {
  const dispatch = useAppDispatch();
  const [dragPreview, setDragPreview] = useState<ObjectDragPreview | null>(null);
  const sessionRef = useRef<DragSession | null>(null);

  const beginDrag = usePointerDrag(containerRef, {
    onMove: (move) => {
      const session = sessionRef.current;
      if (!session) return;

      if (!session.moved) {
        if (
          Math.abs(move.clientDx) < DRAG_THRESHOLD &&
          Math.abs(move.clientDy) < DRAG_THRESHOLD
        ) {
          return;
        }
        session.moved = true;
      }

      session.dx = move.dx;
      session.dy = move.dy;

      setDragPreview({
        objectIds: Array.from(session.startPositions.keys()),
        dx: move.dx,
        dy: move.dy,
      });
    },
    onEnd: () => {
      const session = sessionRef.current;
      sessionRef.current = null;

      if (session?.moved) {
        dispatch(
          moveObjects({
            slideId: session.slideId,
            moves: Array.from(session.startPositions.entries()).map(([id, position]) => ({
              id,
              x: position.x + session.dx,
              y: position.y + session.dy,
            })),
          })
        );
        onDragEnd?.();
      }

      setDragPreview(null);
    },
  });

  const onObjectMouseDown = (objectId: string, event: MouseEvent<HTMLElement>) => {
    if (event.button !== 0 || !slide) return;

    const idsForDrag = selectedIds.includes(objectId) ? selectedIds : [objectId];

    const startPositions = new Map<string, { x: number; y: number }>();
    slide.objects.forEach((obj) => {
      if (idsForDrag.includes(obj.id)) {
        startPositions.set(obj.id, { x: obj.x, y: obj.y });
      }
    });

    sessionRef.current = {
      slideId: slide.id,
      startPositions,
      dx: 0,
      dy: 0,
      moved: false,
    };

    beginDrag(event.clientX, event.clientY);
  };

  return { onObjectMouseDown, dragPreview };
}

export { useObjectDrag };