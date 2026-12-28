/* Touch devices: a visible "Done" button beside the field being typed in, so closing the keyboard is obvious */
(function () {
  if (!window.matchMedia('(pointer: coarse)').matches) return;
  const TYPES = ['text', 'email', 'tel', 'password', 'search', 'number', 'url'];
  const typing = el => !!el && !el.readOnly && !el.disabled && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && TYPES.includes(el.type)));
  let field = null, timer = 0;

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'kbd-done'; btn.textContent = 'Done'; btn.hidden = true;
  btn.setAttribute('aria-label', 'Close keyboard');
  document.body.appendChild(btn);

  function place() {
    if (!field || !field.isConnected) return hide();
    const r = field.getBoundingClientRect(), vv = window.visualViewport;
    const top = vv ? vv.offsetTop : 0, bottom = top + (vv ? vv.height : innerHeight);
    let y = r.top - btn.offsetHeight - 6;
    if (y < top + 6) y = r.bottom + 6;
    btn.style.top = Math.max(top + 6, Math.min(y, bottom - btn.offsetHeight - 6)) + 'px';
    btn.style.left = Math.max(8, Math.min(r.right, innerWidth - 8) - btn.offsetWidth) + 'px';
  }
  function hide() { field = null; btn.hidden = true; clearInterval(timer); }

  document.addEventListener('focusin', e => {
    if (!typing(e.target)) return;
    field = e.target; btn.hidden = false;
    if (field.tagName === 'INPUT' && !field.hasAttribute('enterkeyhint') && !field.form) field.setAttribute('enterkeyhint', 'done');
    place(); clearInterval(timer); timer = setInterval(place, 200);   // follows the field while the keyboard slides in or the screen re-renders
  });
  document.addEventListener('focusout', e => { if (e.target === field) hide(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.defaultPrevented && !e.isComposing && e.target === field && field.getAttribute('enterkeyhint') === 'done') field.blur();
  });
  btn.addEventListener('pointerdown', e => e.preventDefault());   // keep focus until the click lands
  btn.addEventListener('click', e => { e.stopPropagation(); if (field) field.blur(); hide(); });
  window.addEventListener('scroll', () => field && place(), true);
})();
