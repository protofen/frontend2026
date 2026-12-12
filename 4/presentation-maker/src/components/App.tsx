import { useSelector } from 'react-redux';
import { getIsPreviewMode } from '../store/slices/selectors.js';
import { Toolbar } from './Toolbar.js';
import { SlideList } from './SlideList.js';
import { Workspace } from './Workspace.js';
import { PreviewOverlay } from './PreviewOverlay.js';
import styles from './App.module.css';

function App() {
  const isPreviewMode = useSelector(getIsPreviewMode);

  if (isPreviewMode) {
    return <PreviewOverlay />;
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