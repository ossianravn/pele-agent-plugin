'use strict';
(() => {
  const KEY = 'pele-board-theme';
  let saved = null;
  const match = document.cookie.match(/(?:^|;\s*)pele-board-theme=(light|dark)(?:;|$)/);
  if (match) saved = match[1];
  if (!saved) {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored === 'light' || stored === 'dark') saved = stored;
    } catch {}
  }
  if (saved) document.documentElement.dataset.theme = saved;
})();
