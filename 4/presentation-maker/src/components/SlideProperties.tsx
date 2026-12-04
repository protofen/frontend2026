import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { setBackgroundColor, clearBackground } from '../store/slices/presentationSlice';
import { Button } from './Button';
import styles from './SlideProperties.module.css';

function SlideProperties({ slideId }: { slideId: string }) {
  const dispatch = useAppDispatch();
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const slide = presentation?.slides.find((s) => s.id === slideId);

  if (!slide) return null;

  return (
    <div className={styles.panel}>
      <h3>Свойства слайда</h3>
      <label>
        Цвет фона
        <input
          type="color"
          className={styles.color}
          value={slide.background.type === 'color' ? slide.background.color : '#ffffff'}
          onChange={(e) => dispatch(setBackgroundColor({ slideId, color: e.target.value }))}
        />
      </label>
      <Button text="Сбросить фон" onClick={() => dispatch(clearBackground({ slideId }))} />
    </div>
  );
}

export { SlideProperties };