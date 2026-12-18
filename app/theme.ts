export const themeColors = { light: '#f5f1ea', dark: '#12110e' } as const;

export const initializeTheme = `
(() => {
  let theme;
  try {
    theme = localStorage.getItem('theme');
  } catch {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content', theme === 'dark' ? '${themeColors.dark}' : '${themeColors.light}'
  );
})();
`;
