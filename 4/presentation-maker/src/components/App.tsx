import { useSelector } from 'react-redux';
import { useAppDispatch } from '../store/hooks.js';
import { setPreviewMode } from '../store/slices/presentationSlice.js';
import { getPresentation, getIsPreviewMode } from '../store/slices/selectors.js';
import { useHistoryUI } from '../hooks/useHistoryUI.js';
import { Toolbar } from './Toolbar.js';
import { SlideList } from './SlideList.js';
import { Workspace } from './Workspace.js';
import { PreviewOverlay } from './PreviewOverlay.js';
import styles from './App.module.css';

function App() {
  const presentation = useSelector(getPresentation);
  const isPreviewMode = useSelector(getIsPreviewMode);
  const dispatch = useAppDispatch();
  const { canUndo, canRedo, onUndo, onRedo } = useHistoryUI();

  if (!presentation) return <div>Загрузка...</div>;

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
      <Toolbar
        presentation={presentation}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={onUndo}
        onRedo={onRedo}
      />
      <div className={styles.body}>
        <SlideList presentation={presentation} />
        <Workspace />
      </div>
    </div>
  );
}

export { App };
