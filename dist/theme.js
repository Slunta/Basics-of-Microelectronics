(() => {
  const key = 'microelectronics-theme';
  const valid = new Set(['system', 'light', 'dark']);
  const system = matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let choice = 'system';

  try {
    const saved = localStorage.getItem(key);
    if (valid.has(saved)) choice = saved;
  } catch {
    // Theme changes still work for this page when storage is disabled.
  }

  function applyTheme() {
    const dark = choice === 'dark' || (choice === 'system' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeColor.content = dark ? '#111520' : '#f6f7fa';
    window.StudyLabTheme?.update(choice, dark);
  }

  applyTheme();
  if (system.addEventListener) system.addEventListener('change', applyTheme);
  else system.addListener(applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('#theme');
    select.value = choice;
    select.addEventListener('change', () => {
      choice = select.value;
      try {
        localStorage.setItem(key, choice);
      } catch {
        // Keep the current selection even if it cannot be saved.
      }
      applyTheme();
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return;
      choice = valid.has(event.newValue) ? event.newValue : 'system';
      select.value = choice;
      applyTheme();
    });
  });
})();
