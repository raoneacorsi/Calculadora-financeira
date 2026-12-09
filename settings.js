(() => {
  const language = document.getElementById('settings-language');
  language.value = fcI18n.language;
  language.addEventListener('change', () => fcI18n.setLanguage(language.value));
  const dialog = document.getElementById('settings-dialog');
  const open = document.getElementById('settings-open');
  open.addEventListener('click', () => dialog.showModal());
  for (const id of ['settings-close','settings-done']) {
    document.getElementById(id).addEventListener('click', () => dialog.close());
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => open.focus());
})();
