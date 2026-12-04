import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAppDispatch } from '../store/hooks';
import { updateTextStyle, removeObjects } from '../store/slices/presentationSlice';
import { Button } from './Button';
import styles from './TextStylePanel.module.css';

type Props = {
  slideId: string;
  objectId: string;
  onDelete: () => void;
};

function TextStylePanel({ slideId, objectId }: Props) {
  const dispatch = useAppDispatch();
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const slide = presentation?.slides.find((s) => s.id === slideId);
  const obj = slide?.objects.find((o) => o.id === objectId);

  if (!obj || obj.type !== 'text') return null;

  return (
    <div className={styles.panel}>
      <h3>Стиль текста</h3>
      <label>
        Шрифт
        <select
          className={styles.select}
          value={obj.fontFamily}
          onChange={(e) =>
            dispatch(updateTextStyle({ slideId, objectId, fontFamily: e.target.value, fontSize: obj.fontSize, fontColor: obj.fontColor }))
          }
        >
          <option value="Arial">Arial</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Courier New">Courier New</option>
        </select>
      </label>
      <label>
        Размер
        <input
          type="number"
          className={styles.number}
          value={obj.fontSize}
          onChange={(e) =>
            dispatch(updateTextStyle({ slideId, objectId, fontFamily: obj.fontFamily, fontSize: Number(e.target.value), fontColor: obj.fontColor }))
          }
        />
      </label>
      <label>
        Цвет
        <input
          type="color"
          className={styles.color}
          value={obj.fontColor}
          onChange={(e) =>
            dispatch(updateTextStyle({ slideId, objectId, fontFamily: obj.fontFamily, fontSize: obj.fontSize, fontColor: e.target.value }))
          }
        />
      </label>
      <Button text="Удалить объект" onClick={() => dispatch(removeObjects({ slideId, objectIds: [objectId] }))} />
    </div>
  );
}

export { TextStylePanel };