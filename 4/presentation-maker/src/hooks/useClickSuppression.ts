import { useCallback, useRef } from 'react';

type ClickSuppression = {
  suppressNextClick: () => void;
  consumeSuppressedClick: () => boolean;
};

function useClickSuppression(): ClickSuppression {
  const suppressedRef = useRef(false);

  const suppressNextClick = useCallback(() => {
    suppressedRef.current = true;

    window.setTimeout(() => {
      suppressedRef.current = false;
    }, 0);
  }, []);

  const consumeSuppressedClick = useCallback((): boolean => {
    if (!suppressedRef.current) return false;
    suppressedRef.current = false;
    return true;
  }, []);

  return { suppressNextClick, consumeSuppressedClick };
}

export { useClickSuppression };
