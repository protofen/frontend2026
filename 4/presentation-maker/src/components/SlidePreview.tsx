import type { Slide } from '../types/slide';
import styles from './SlidePreview.module.css';

type Props = {
  slide: Slide;
  isSmall?: boolean;
  isFullscreen?: boolean;
};

function getBackgroundStyle(background: Slide['background']) {
  if (background.type === 'color') return { backgroundColor: background.color };
  if (background.type === 'image') return { backgroundImage: `url(${background.src})`, backgroundSize: 'cover' };
  if (background.type === 'gradient') {
    const direction = background.mode === 'linear' ? `${background.angle || 0}deg` : 'circle';
    return { background: `${background.mode}-gradient(${direction}, ${background.colors.join(', ')})` };
  }
  return {};
}

function SlidePreview({ slide, isSmall, isFullscreen }: Props) {
  const className = `${styles.slide} ${isSmall ? styles.small : ''} ${isFullscreen ? styles.fullscreen : ''}`;

  return (
    <div className={className} style={getBackgroundStyle(slide.background)}>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {slide.objects.map((obj) => (
          <div
            key={obj.id}
            style={{
              position: 'absolute',
              left: obj.x,
              top: obj.y,
              width: obj.width,
              height: obj.height,
            }}
          >
            {obj.type === 'text' ? (
              <div style={{ width: '100%', height: '100%', fontFamily: obj.fontFamily, fontSize: obj.fontSize, color: obj.fontColor }}>
                {obj.content}
              </div>
            ) : (
              <img src={obj.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export { SlidePreview };