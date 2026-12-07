import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks.js';
import { undoPresentation, redoPresentation } from '../store/thunks.js';
import { getCanUndo, getCanRedo } from '../store/slices/selectors.js';

type HistoryUI = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function useHistoryUI(): HistoryUI {
  const dispatch = useAppDispatch();
  const canUndo = useSelector(getCanUndo);
  const canRedo = useSelector(getCanRedo);

  const onUndo = useCallback(() => {
    dispatch(undoPresentation());
  }, [dispatch]);

  const onRedo = useCallback(() => {
    dispatch(redoPresentation());
  }, [dispatch]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMod = event.ctrlKey || event.metaKey;
      if (!isMod) return;

      const key = event.key.toLowerCase();

      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        onUndo();
        return;
      }

      if ((key === 'z' && event.shiftKey) || key === 'y') {
        event.preventDefault();
        onRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onUndo, onRedo]);

  return { canUndo, canRedo, onUndo, onRedo };
}

export { useHistoryUI };
