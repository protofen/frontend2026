import { useRef, useState } from 'react';
import type { MouseEvent, RefObject } from 'react';
import type { Slide } from '../types/slide';
import type { ObjectResizePreview } from '../types/interaction';
import { resizeObjects } from '../store/slices/presentationSlice';
import { useAppDispatch } from '../store/hooks';
import { usePointerDrag } from './usePointerDrag';

const MIN_SIZE = 30;
const RESIZE_THRESHOLD = 1;

type UseObjectResizeParams = {
  slide: Slide | undefined;
  containerRef: RefObject<HTMLElement | null>;
  onResizeEnd?: () => void;
};

type ObjectResize = {
  onObjectResizeMouseDown: (objectId: string, event: MouseEvent<HTMLElement>) => void;
  resizePreview: ObjectResizePreview | null;
};

type ResizeSession = {
  slideId: string;
  objectId: string;
  startWidth: number;
  startHeight: number;
  width: number;
  height: number;
  moved: boolean;
};

function useObjectResize({
  slide,
  containerRef,
  onResizeEnd,
}: UseObjectResizeParams): ObjectResize {
  const dispatch = useAppDispatch();
  const [resizePreview, setResizePreview] = useState<ObjectResizePreview | null>(null);
  const sessionRef = useRef<ResizeSession | null>(null);

  const beginResize = usePointerDrag(containerRef, {
    onMove: (move) => {
      const session = sessionRef.current;
      if (!session) return;

      if (
        !session.moved &&
        Math.abs(move.dx) < RESIZE_THRESHOLD &&
        Math.abs(move.dy) < RESIZE_THRESHOLD
      ) {
        return;
      }
      session.moved = true;

      session.width = Math.max(MIN_SIZE, session.startWidth + move.dx);
      session.height = Math.max(MIN_SIZE, session.startHeight + move.dy);

      setResizePreview({
        objectId: session.objectId,
        width: session.width,
        height: session.height,
      });
    },
    onEnd: () => {
      const session = sessionRef.current;
      sessionRef.current = null;

      if (session?.moved) {
        dispatch(
          resizeObjects({
            slideId: session.slideId,
            resizes: [
              {
                id: session.objectId,
                width: session.width,
                height: session.height,
              },
            ],
          })
        );
        onResizeEnd?.();
      }

      setResizePreview(null);
    },
  });

  const onObjectResizeMouseDown = (objectId: string, event: MouseEvent<HTMLElement>) => {
    if (event.button !== 0 || !slide) return;

    const obj = slide.objects.find((item) => item.id === objectId);
    if (!obj) return;

    event.preventDefault();

    sessionRef.current = {
      slideId: slide.id,
      objectId,
      startWidth: obj.width,
      startHeight: obj.height,
      width: obj.width,
      height: obj.height,
      moved: false,
    };

    beginResize(event.clientX, event.clientY);
  };

  return { onObjectResizeMouseDown, resizePreview };
}

export { useObjectResize };