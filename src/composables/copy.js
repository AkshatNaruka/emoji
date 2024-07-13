import { useCallback } from 'react';

export const useCopy = () => {
  const copy = useCallback((text, options) => {
    navigator.clipboard.writeText(text).then(() => {
      if (options?.notificationMessage) {
        alert(options.notificationMessage);
      }
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  }, []);

  return { copy };
};
