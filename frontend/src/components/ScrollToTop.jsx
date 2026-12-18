
import { useLayoutEffect } from 'react';
import {
  useLocation,
  useNavigationType
} from 'react-router-dom';

const ScrollToTop = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Keep browser's native scroll restoration enabled
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'auto';
  }, []);

  // Scroll to top only for new navigation.
  // On browser Back/Forward (POP), let the browser restore position.
  useLayoutEffect(() => {
    if (navigationType === 'POP') {
      return;
    }

    window.scrollTo(0, 0);
  }, [location.key, navigationType]);

  return null;
};

export default ScrollToTop;
