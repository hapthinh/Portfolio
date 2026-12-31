import { useEffect, useState } from "react";

// Types a word, holds it, deletes it, moves to the next. `words` must be a stable reference.
export function useTypewriter(words, enabled = true) {
  const [state, setState] = useState({ index: 0, length: words[0].length, deleting: false });
  const { index, length, deleting } = state;
  const word = words[index];

  useEffect(() => {
    if (!enabled) return undefined;

    const isFull = !deleting && length === word.length;
    const isEmpty = deleting && length === 0;
    const delay = isFull ? 2200 : isEmpty ? 300 : deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (isFull) setState({ index, length, deleting: true });
      else if (isEmpty) setState({ index: (index + 1) % words.length, length: 0, deleting: false });
      else setState({ index, length: length + (deleting ? -1 : 1), deleting });
    }, delay);

    return () => clearTimeout(timer);
  }, [words, enabled, index, length, deleting, word]);

  return enabled ? word.slice(0, length) : words[0];
}
