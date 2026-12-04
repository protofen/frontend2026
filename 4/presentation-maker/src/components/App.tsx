import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setPreviewMode } from '../store/slices/presentationSlice';
import { useAppDispatch } from '../store/hooks';
import { Toolbar } from './Toolbar';
import { SlideList } from './SlideList';
import { Workspace } from './Workspace';
import { PreviewOverlay } from './PreviewOverlay';
import styles from './App.module.css';

function App() {
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const isPreviewMode = useSelector((state: RootState) => state.presentation.isPreviewMode);
  const dispatch = useAppDispatch();

  if (!presentation) {
    return <div>Загрузка...</div>;
  }

  if (isPreviewMode) {
    return (
      <PreviewOverlay
        presentation={presentation}
        onClose={() => dispatch(setPreviewMode(false))}
      />
    );
  }

  return (
    <div className={styles.app}>
      <Toolbar />
      <div className={styles.body}>
        <SlideList />
        <Workspace />
      </div>
    </div>
  );
}

export { App };