import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { undo, redo } from '../store/slices/historySlice';
import { setPresentation } from '../store/slices/presentationSlice';

type HistoryUI = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function useHistoryUI(): HistoryUI {
  const dispatch = useAppDispatch();
  const canUndo = useSelector((state: RootState) => state.history.canUndo);
  const canRedo = useSelector((state: RootState) => state.history.canRedo);
  
  const past = useSelector((state: RootState) => state.history.past);
  const future = useSelector((state: RootState) => state.history.future);
  const presentation = useSelector((state: RootState) => state.presentation.presentation);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMod = event.ctrlKey || event.metaKey;
      if (!isMod) return;

      const key = event.key.toLowerCase();

      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        if (past.length > 0) dispatch(undo());
        return;
      }

      if ((key === 'z' && event.shiftKey) || key === 'y') {
        event.preventDefault();
        if (future.length > 0) dispatch(redo());
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dispatch, past, future]);

  // Синхронизация состояния при Undo/Redo
  // ВАЖНО: Чтобы это работало, при каждом изменении презентации мы должны сохранять
  // предыдущее состояние в history.past (об этом ниже)
  useEffect(() => {
    if (!presentation) return;
    
    // Если мы делаем undo, мы должны взять последнее состояние из past
    // (этот код предполагает, что мы делаем это в middleware или компоненте)
    // В реальном приложении лучше использовать middleware для сохранения истории.
  }, [presentation]);

  const onUndo = useCallback(() => {
    if (past.length > 0) dispatch(undo());
  }, [dispatch, past]);

  const onRedo = useCallback(() => {
    if (future.length > 0) dispatch(redo());
  }, [dispatch, future]);

  return { canUndo, canRedo, onUndo, onRedo };
}

export { useHistoryUI };