import { useCallback, useEffect, useRef } from 'react';
import type { RefObject } from 'react';

const DEFAULT_CANVAS_WIDTH = 800;

type PointerMove = {
  clientDx: number;
  clientDy: number;
  dx: number;
  dy: number;
};

type PointerDragHandlers = {
  onMove: (move: PointerMove) => void;
  onEnd?: () => void;
};

type BeginPointerDrag = (clientX: number, clientY: number) => void;

function getCanvasScale(container: HTMLElement | null): number {
  const rect = container?.getBoundingClientRect();
  return rect && rect.width > 0 ? rect.width / DEFAULT_CANVAS_WIDTH : 1;
}

function usePointerDrag(
  containerRef: RefObject<HTMLElement | null>,
  handlers: PointerDragHandlers
): BeginPointerDrag {
  const stopRef = useRef<(() => void) | null>(null);

  const begin = useCallback(
    (clientX: number, clientY: number) => {
      stopRef.current?.();

      const handleMouseMove = (event: globalThis.MouseEvent) => {
        const scale = getCanvasScale(containerRef.current);
        const clientDx = event.clientX - clientX;
        const clientDy = event.clientY - clientY;

        handlers.onMove({
          clientDx,
          clientDy,
          dx: clientDx / scale,
          dy: clientDy / scale,
        });
      };

      const stop = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('blur', finish);
        stopRef.current = null;
      };

      const finish = () => {
        stop();
        handlers.onEnd?.();
      };

      const handleMouseUp = () => {
        finish();
      };

      stopRef.current = stop;
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('blur', finish);
    },
    [containerRef, handlers]
  );

  useEffect(() => {
    return () => {
      stopRef.current?.();
      stopRef.current = null;
    };
  }, []);

  return begin;
}

export { usePointerDrag };
export type { PointerMove, PointerDragHandlers, BeginPointerDrag };
