import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { addSlide, updatePresentationName, setPreviewMode } from '../store/slices/presentationSlice';
import { undo, redo } from '../store/slices/historySlice';
import { useHistoryUI } from '../hooks/useHistoryUI';
import { usePdfExport } from '../hooks/usePdfExport';
import { Button } from './Button';
import { TextInput } from './TextInput';
import styles from './Toolbar.module.css';

function Toolbar() {
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const dispatch = useAppDispatch();
  const { canUndo, canRedo, onUndo, onRedo } = useHistoryUI();
  const { exportToPdf } = usePdfExport();

  if (!presentation) return null;

  return (
    <div className={styles.toolbar}>
      <TextInput
        value={presentation.name}
        onChange={(e) => dispatch(updatePresentationName(e.target.value))}
        className={styles.nameInput}
      />
      <Button text="↩ Отменить" onClick={onUndo} disabled={!canUndo} />
      <Button text="↪ Повторить" onClick={onRedo} disabled={!canRedo} />
      <Button text="+ Слайд" onClick={() => dispatch(addSlide({ slideName: 'Новый слайд' }))} />
      <Button text="Экспорт в PDF" onClick={() => exportToPdf(presentation)} />
      <Button text="Предпросмотр" onClick={() => dispatch(setPreviewMode(true))} />
    </div>
  );
}

export { Toolbar };