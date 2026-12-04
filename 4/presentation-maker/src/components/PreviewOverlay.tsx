import { useState } from 'react';
import type { Presentation } from '../types/presentation';
import { Button } from './Button';
import { SlidePreview } from './SlidePreview';
import styles from './PreviewOverlay.module.css';

type Props = {
  presentation: Presentation;
  onClose: () => void;
};

function PreviewOverlay({ presentation, onClose }: Props) {
  const [index, setIndex] = useState(0);

  return (
    <div className={styles.overlay}>
      <div className={styles.content}>
        <SlidePreview slide={presentation.slides[index]} isFullscreen />
      </div>
      <div className={styles.controls}>
        <Button text="←" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} />
        <span className={styles.counter}>
          {index + 1} / {presentation.slides.length}
        </span>
        <Button text="→" onClick={() => setIndex((i) => Math.min(presentation.slides.length - 1, i + 1))} disabled={index === presentation.slides.length - 1} />
        <Button text="Закрыть" onClick={onClose} />
      </div>
    </div>
  );
}

export { PreviewOverlay };