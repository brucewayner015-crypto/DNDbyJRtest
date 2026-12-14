/* Login and DM art is a browser preference, separate from a character's account.
   This picker only changes the host element and never reads the sheet or Firebase. */
(() => {
  const [lands, trims] = [
    {
      "summit": "Звёздный перевал",
      "classic": "Кожа и золото",
      "steel": "Полуночная сталь",
      "grove": "Изумрудный лес",
      "necromancer": "Кровь и кость",
      "amethyst": "Королевский пурпур",
      "desert": "Пески пустыни",
      "frozen": "Ледяной трон",
      "ember": "Драконье пламя",
      "moonlit": "Лунное серебро",
      "sepia": "Архив архивариуса",
      "volcanic": "Пепел вулкана",
      "abyssal": "Океанская бездна",
      "crimson_court": "Кровавый двор",
      "fae": "Фейный сумрак",
      "storm": "Грозовое небо",
      "swamp": "Гнилые топи",
      "celestial": "Небесный чертог",
      "obsidian": "Обсидиановый клинок",
      "autumn": "Осенний листопад",
      "plague": "Чумной доктор"
    },
    {
      "classic": "Классика",
      "gothic": "Резная рамка",
      "ornate": "Дворцовый узор",
      "minimal": "Ветхий манускрипт",
      "runic": "Руны стража",
      "royal_seal": "Королевская печать",
      "crystal": "Кристальная грань",
      "scroll": "Свиток хранителя"
    }
  ];
  const gate = document.getElementById('olGate');
  const scope = gate || document.body;
  const tools = gate || document.querySelector('.dm-header');
  if (!tools || typeof HTMLDialogElement === 'undefined') return;

  const key = 'dndbyjr:looks:' + new URL('.', location.href).pathname;
  const current = {land:'summit', trim:'classic'};
  const choices = {land:lands, trim:trims};
  const opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'look-trigger';
  opener.setAttribute('aria-label','Выбрать тему и рамки');
  opener.setAttribute('aria-haspopup','dialog');
  opener.title = 'Оформление';
  opener.innerHTML = '<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24"><path d="M12 2C5 2 2 7.3 2 12.1 2 18 7 22 12 22c3 0 3-2.7 2-4.1-1.6-2.1-.2-3.8 1.8-3.8H18c6 0 5.3-7.5-1.5-11.1A11 11 0 0 0 12 2Z"/><g fill="currentColor" stroke="none"><circle cx="7" cy="14" r="1.5"/><circle cx="7.5" cy="9" r="1.5"/><circle cx="12" cy="6.5" r="1.5"/><circle cx="17" cy="8.5" r="1.5"/></g></svg>';
  tools.prepend(opener);

  const dialog = document.createElement('dialog');
  dialog.className = 'look-picker';
  dialog.setAttribute('aria-labelledby','lookTitle');
  dialog.innerHTML = '<header><h2 id="lookTitle">Оформление</h2><button type="button" class="look-close" aria-label="Закрыть">×</button></header>' +
    '<p>Для экрана входа и панели мастера на этом устройстве</p>' +
    '<nav aria-label="Оформление"><button type="button" data-kind="land">Темы</button><button type="button" data-kind="trim">Рамки</button></nav>' +
    '<div class="look-options"></div><button type="button" class="look-done">Готово</button>';
  scope.append(dialog);
  const grid = dialog.querySelector('.look-options');
  let kind = 'land';
  function paint() {
    scope.dataset.land = current.land;
    scope.dataset.trim = current.trim;
    for (const item of grid.children) {
      item.setAttribute('aria-pressed',String(item.dataset.value === current[kind]));
    }
  }
  function restore(value) {
    try {
      const pair = JSON.parse(value || '{}');
      for (const name of Object.keys(choices)) {
        if (Object.prototype.hasOwnProperty.call(choices[name],pair[name])) current[name] = pair[name];
      }
    } catch (_) { /* Keep the last valid choice. */ }
    paint();
  }
  function display(next) {
    kind = next;
    for (const b of dialog.querySelectorAll('[data-kind]')) b.setAttribute('aria-pressed',String(b.dataset.kind === kind));
    grid.replaceChildren();
    for (const [id,label] of Object.entries(choices[kind])) {
      const item = document.createElement('button');
      item.type = 'button';
      item.dataset.value = id;
      item.innerHTML = '<span class="look-sample" aria-hidden="true"></span><span class="theme-name"></span><span class="theme-check" aria-hidden="true">✓</span>';
      item.children[0].dataset[kind === 'land' ? 'art' : 'trim'] = id;
      item.children[1].textContent = label;
      item.addEventListener('click', () => {
        current[kind] = id;
        paint();
        try { localStorage.setItem(key,JSON.stringify(current)); } catch (_) {}
      });
      grid.append(item);
    }
    paint();
    grid.scrollTop = 0;
    grid.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  }
  opener.addEventListener('click', () => {
    dialog.showModal();
    display('land');
  });
  for (const b of dialog.querySelectorAll('[data-kind]')) b.addEventListener('click', () => display(b.dataset.kind));
  for (const b of dialog.querySelectorAll('.look-close,.look-done')) b.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
  try { restore(localStorage.getItem(key)); } catch (_) { paint(); }
  addEventListener('storage', e => { if (e.key === key) restore(e.newValue); });
})();
