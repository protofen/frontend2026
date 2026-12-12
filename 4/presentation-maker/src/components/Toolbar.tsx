import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks.js';
import {
  addSlide,
  setPreviewMode,
  updatePresentationName,
} from '../store/slices/presentationSlice.js';
import { getPresentation } from '../store/slices/selectors.js';
import { savePresentation } from '../functions/presentation.js';
import { useHistoryUI } from '../hooks/useHistoryUI.js';
import { usePdfExport } from '../hooks/usePdfExport.tsx';
import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import styles from './Toolbar.module.css';

function Toolbar() {
  const dispatch = useAppDispatch();
  const presentation = useSelector(getPresentation);
  const { canUndo, canRedo, onUndo, onRedo } = useHistoryUI();
  const { exportToPdf } = usePdfExport();

  if (!presentation) return null;

  const handleNameChange = (value: string) => {
    dispatch(updatePresentationName(value));
  };

  const handleAddSlide = () => {
    dispatch(addSlide({ slideName: `Слайд ${presentation.slides.length + 1}` }));
  };

  const handleSave = () => {
    const json = savePresentation(presentation);
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${presentation.name}.json`;
    link.click();
  };

  const handlePreview = () => {
    dispatch(setPreviewMode(true));
  };

  const handleExportPdf = () => {
    void exportToPdf(presentation);
  };

  return (
    <div className={styles.toolbar}>
      <TextInput
        value={presentation.name}
        placeholder="Название презентации"
        onChange={handleNameChange}
        className={styles.nameInput}
      />
      <Button text="↩ Отменить" onClick={onUndo} disabled={!canUndo} />
      <Button text="↪ Повторить" onClick={onRedo} disabled={!canRedo} />
      <Button text="+ Слайд" onClick={handleAddSlide} />
      <Button text="Сохранить" onClick={handleSave} />
      <Button text="Экспорт PDF" onClick={handleExportPdf} />
      <Button text="Предпросмотр" onClick={handlePreview} />
    </div>
  );
}

export { Toolbar };