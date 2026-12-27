/**
 * The way from the previous design to the new one. functions/_middleware.js adds
 * this file to the pages of the previous design; the new design has its own
 * switch (src/components/DesignSwitch.tsx).
 */
(function () {
  var WORDS = {
    en: 'Try the new design',
    fi: 'Kokeile uutta ulkoasua',
    sv: 'Testa den nya designen',
    da: 'Prøv det nye design',
    de: 'Neues Design ausprobieren',
    es: 'Probar el nuevo diseño',
    ar: 'جرّب التصميم الجديد',
    fa: 'طراحی جدید را ببینید'
  };
  // Not inside the phone frames of the device studio.
  if (window.top !== window.self) return;

  var root = document.documentElement;
  var style = document.createElement('style');
  style.textContent =
    '.alux-design-switch{position:fixed;z-index:39;inset-inline-start:1rem;bottom:5.75rem;min-height:2.75rem;padding:0 1.1rem;' +
    'border:1px solid var(--border-subtle,#8886);border-radius:999px;background:var(--surface-1,#fff);color:var(--foreground,#111);' +
    'font-family:inherit;font-size:.875rem;font-weight:600;line-height:1;cursor:pointer;box-shadow:0 6px 24px #0003}' +
    '.alux-design-switch:hover{color:var(--primary,#111);border-color:currentColor}' +
    '.alux-design-switch:focus-visible{outline:2px solid var(--primary,#111);outline-offset:3px}' +
    '.alux-design-switch[hidden]{display:none}' +
    '@media(min-width:1024px){.alux-design-switch{bottom:1.25rem}}' +
    '.alux-design-switch svg{display:none;width:1.25rem;height:1.25rem;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}' +
    // In the header: an icon beside the world and the language.
    '.alux-design-switch--bar{position:static;flex:none;display:inline-grid;place-items:center;width:2.5rem;min-height:2.5rem;padding:0;box-shadow:none}' +
    '.alux-design-switch--bar svg{display:block}.alux-design-switch--bar span{display:none}' +
    '@media print{.alux-design-switch{display:none}}';

  var button = document.createElement('button');
  button.type = 'button';
  button.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 8.5v-4h11v11h-4"/><path d="M4.5 8.5h11v11h-11z"/></svg><span></span>';
  var text = button.querySelector('span');
  var wide = window.matchMedia('(min-width: 1200px)');
  button.addEventListener('click', function () {
    document.cookie = 'alux-design=new; path=/; max-age=31536000; samesite=lax; secure';
    window.location.reload();
  });

  // The language and width at which the header had no room.
  var crowded = '';
  function crowd() {
    return root.lang + window.innerWidth;
  }

  function put(place) {
    button.className = 'alux-design-switch' + (place === document.body ? '' : ' alux-design-switch--bar');
    place.appendChild(button);
  }

  function update() {
    var words = WORDS[(root.lang || 'en').slice(0, 2)] || WORDS.en;
    if (text.textContent !== words) {
      text.textContent = words;
      button.setAttribute('aria-label', words);
      button.title = words;
    }
    // At the end of the header where it fits, else afloat in the corner.
    var world = wide.matches && document.querySelector('header .world-switch');
    var bar = world && world.parentElement;
    if (bar && button.parentElement !== bar && crowded !== crowd()) {
      var header = bar.closest('header');
      var height = header.offsetHeight;
      put(bar);
      // Longer words, as in Finnish, would break into two lines.
      if (header.offsetHeight > height) {
        crowded = crowd();
        put(document.body);
      }
    } else if (!bar && button.parentElement !== document.body) {
      put(document.body);
    } else if (!button.isConnected) {
      put(document.body);
    }
    // The full-screen tools keep their screen to themselves.
    button.hidden = /^\/mobile(\/|$)|\/portfolio\/workflow\/admin/.test(window.location.pathname);
  }

  function start() {
    // After React has taken over the page, so that it finds what it expects.
    setTimeout(function () {
      document.head.appendChild(style);
      update();
      wide.addEventListener('change', update);
      // A new page brings a new header.
      new MutationObserver(function () {
        if (!button.isConnected || (wide.matches && button.parentElement === document.body)) update();
      }).observe(document.body, { childList: true, subtree: true });
      new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['lang'] });
      new MutationObserver(update).observe(document.head, { childList: true, subtree: true, characterData: true });
    }, 300);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
