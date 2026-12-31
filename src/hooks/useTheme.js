import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const reducedMotion = '(prefers-reduced-motion: reduce)';

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  // Layout effect: the class must be applied before the view transition captures the new look.
  useLayoutEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = (event) => {
    const flip = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

    if (!document.startViewTransition || window.matchMedia(reducedMotion).matches) {
      flip();
      return;
    }

    // The new theme spreads out as a circle from the switch that was pressed.
    const box = event.currentTarget.parentElement.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;

    root.classList.add('theme-changing');
    const transition = document.startViewTransition(() => flushSync(flip));

    transition.ready
      .then(() => root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      ))
      .catch(() => {}); // Skipped by the browser (e.g. hidden tab): the theme still changes.
    transition.finished.finally(() => root.classList.remove('theme-changing'));
  };

  return { theme, toggleTheme };
}
