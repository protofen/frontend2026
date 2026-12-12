import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks.js';
import { setPreviewMode } from '../store/slices/presentationSlice.js';
import { getSlides } from '../store/slices/selectors.js';
import { SlidePreview } from './SlidePreview.js';
import { Button } from './Button.js';
import styles from './PreviewOverlay.module.css';

function PreviewOverlay() {
  const dispatch = useAppDispatch();
  const slides = useSelector(getSlides);
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const total = slides.length;

  const handlePrev = () => {
    setIndex((i) => Math.max(0, i - 1));
  };

  const handleNext = () => {
    setIndex((i) => Math.min(total - 1, i + 1));
  };

  const handleClose = () => {
    dispatch(setPreviewMode(false));
  };

  if (!slide) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.content}>
        <SlidePreview slide={slide} />
      </div>
      <div className={styles.controls}>
        <Button
          text="Назад"
          onClick={handlePrev}
          className={index === 0 ? styles.disabled : ''}
        />
        <span className={styles.counter}>
          {index + 1} / {total}
        </span>
        <Button
          text="Далее"
          onClick={handleNext}
          className={index === total - 1 ? styles.disabled : ''}
        />
        <Button text="Закрыть" onClick={handleClose} />
      </div>
    </div>
  );
}

export { PreviewOverlay };