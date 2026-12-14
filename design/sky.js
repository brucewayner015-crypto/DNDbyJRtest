/* The view is local to this site, independent of any character or cloud account. */
(function () {
  const root = document.documentElement;
  const key = 'dndbyjr:sky:' + new URL('.', location.href).pathname;
  function show(value) {
    const sunset = value === 'sunset';
    root.dataset.sky = sunset ? 'sunset' : 'moon';
    for (const button of document.querySelectorAll('.sky-switch')) {
      button.setAttribute('aria-pressed', String(!sunset));
      button.title = sunset ? 'Включить лунную ночь' : 'Включить закат';
    }
  }
  try { show(localStorage.getItem(key)); } catch (_) { show('moon'); }
  document.addEventListener('DOMContentLoaded', () => {
    for (const slot of document.querySelectorAll('[data-sky-control]')) {
      const button = document.createElement('button');
      button.className = 'sky-switch';
      button.type = 'button';
      button.setAttribute('aria-label', 'Лунная ночь');
      button.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19"><circle cx="12" cy="12" r="4.25"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1"/></svg>' +
        '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19"><path d="M10 2.5a9.6 9.6 0 1 0 11.4 11.3A8.5 8.5 0 0 1 10 2.5Z"/><path fill="currentColor" stroke="none" d="M17 1q.5 4 4 4.5-3.5.45-4 4.5-.5-4-4-4.5Q16.5 5 17 1Zm5 6q.25 2.5 2 2.8-1.75.2-2 2.8-.3-2.6-2-2.8Q21.7 9.5 22 7Z"/></svg>';
      button.addEventListener('click', () => {
        show(root.dataset.sky === 'moon' ? 'sunset' : 'moon');
        try { localStorage.setItem(key, root.dataset.sky); } catch (_) {}
      });
      slot.append(button);
    }
    show(root.dataset.sky);
  });
  window.addEventListener('storage', e => {
    if (e.key === key) show(e.newValue);
  });
})();
