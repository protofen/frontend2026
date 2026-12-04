import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { removeSlides, setActiveSlide } from '../store/slices/presentationSlice';
import { SlidePreview } from './SlidePreview';
import styles from './SlideList.module.css';

function SlideList() {
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const activeSlideId = useSelector((state: RootState) => state.presentation.activeSlideId);
  const dispatch = useAppDispatch();

  if (!presentation) return null;

  return (
    <div className={styles.list}>
      {presentation.slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.item} ${slide.id === activeSlideId ? styles.active : ''}`}
          onClick={() => dispatch(setActiveSlide(slide.id))}
        >
          <span className={styles.number}>{index + 1}</span>
          <div className={styles.thumbnail}>
            <SlidePreview slide={slide} isSmall />
          </div>
          <span className={styles.name}>{slide.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch(removeSlides({ slideIds: [slide.id] }));
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export { SlideList };