// hooks/useAdBlocker.ts
import { useState, useEffect } from 'react';

export const useAdBlocker = () => {
  const [isAdBlocked, setIsAdBlocked] = useState(false);

  useEffect(() => {
    const detectAdBlocker = () => {
      const adElement = document.createElement('div');
      adElement.innerHTML = '&nbsp;';
      adElement.className = 'adsbox';
      adElement.style.position = 'absolute';
      adElement.style.left = '-10000px';
      document.body.appendChild(adElement);

      setTimeout(() => {
        if (adElement.offsetHeight === 0) {
          setIsAdBlocked(true);
        }
        document.body.removeChild(adElement);
      }, 100);
    };

    detectAdBlocker();
  }, []);

  return isAdBlocked;
};