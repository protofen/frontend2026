import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/index';
import { setPresentation } from './store/slices/presentationSlice';
import { createTestPresentation } from './data';
import { App } from './components/App';

const initialData = createTestPresentation();
store.dispatch(setPresentation(initialData));

const root = createRoot(document.getElementById('root')!);

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);