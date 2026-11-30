// Light / dark / follow the system. Stored per browser; applied as data-theme on <html>.
// index.html applies it before the app loads so there's no flash of the wrong theme.
const KEY = 'kahon:theme';
const CHANGE_EVENT = 'kahon:themechange';

export function getTheme() {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}

export function setTheme(value) {
  try {
    if (value === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch { /* storage unavailable: still applies for this visit */ }
  if (value === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

// What's on screen now: the saved choice, or the system's when following it.
export function resolvedTheme() {
  const theme = getTheme();
  if (theme !== 'system') return theme;
  return darkQuery().matches ? 'dark' : 'light';
}

// Calls back when the theme on screen may have changed: picked here or in Settings, or the
// system switched while following it. Returns the unsubscribe function.
export function onThemeChange(callback) {
  const query = darkQuery();
  query.addEventListener('change', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    query.removeEventListener('change', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}
