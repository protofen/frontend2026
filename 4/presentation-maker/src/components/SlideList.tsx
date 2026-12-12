import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks.js';
import { setActiveSlide, removeSlides } from '../store/slices/presentationSlice.js';
import { getSlides, getActiveSlideId } from '../store/slices/selectors.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './SlideList.module.css';

function SlideList() {
  const dispatch = useAppDispatch();
  const slides = useSelector(getSlides);
  const activeSlideId = useSelector(getActiveSlideId);

  const handleSelect = (slideId: string) => {
    dispatch(setActiveSlide(slideId));
  };

  const handleContextMenu = (e: React.MouseEvent, slideId: string) => {
    e.preventDefault();
    if (confirm('Удалить слайд?')) {
      dispatch(removeSlides({ slideIds: [slideId] }));
    }
  };

  return (
    <div className={styles.list}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.item} ${
            slide.id === activeSlideId ? styles.active : ''
          }`}
          onClick={() => handleSelect(slide.id)}
          onContextMenu={(e) => handleContextMenu(e, slide.id)}
        >
          <div className={styles.number}>{index + 1}</div>
          <div className={styles.thumbnail}>
            <SlidePreview slide={slide} />
          </div>
          <div className={styles.name}>{slide.name}</div>
        </div>
      ))}
    </div>
  );
}

export { SlideList };