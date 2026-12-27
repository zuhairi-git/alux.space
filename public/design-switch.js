/**
 * The way from the previous design to the new one. functions/_middleware.js adds
 * this file to the pages of the previous design; the new design has its own
 * switch (src/components/DesignSwitch.tsx). It also makes the World Explorer of
 * the previous design simpler, since that design is a finished build.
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
  // In the World Explorer: the name of the choice, this design, the other one.
  var DESIGNS = {
    en: ['Design', 'Previous design', 'New design'],
    fi: ['Ulkoasu', 'Aiempi ulkoasu', 'Uusi ulkoasu'],
    sv: ['Design', 'Tidigare design', 'Ny design'],
    da: ['Design', 'Tidligere design', 'Nyt design'],
    de: ['Design', 'Früheres Design', 'Neues Design'],
    es: ['Diseño', 'Diseño anterior', 'Diseño nuevo'],
    ar: ['التصميم', 'التصميم السابق', 'التصميم الجديد'],
    fa: ['طراحی', 'طراحی قبلی', 'طراحی جدید']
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
    // The World Explorer: a title, the two designs, the worlds and how they look. Nothing else.
    '.world-explorer__panel:not([data-compact]) :is(.editorial-kicker,.world-explorer__subtitle,.world-explorer__body,.world-explorer__appearance-label),' +
    '.world-tile__swatch,.world-row__swatch,.world-explorer__note[data-hint]{display:none}' +
    '.world-tile{padding:var(--space-4)}.world-row{padding-inline-start:var(--space-4)}' +
    '.world-explorer__panel:not([data-compact]){inline-size:min(100%,60rem);gap:var(--space-6)}' +
    '.world-explorer__panel:not([data-compact]) .world-explorer__title{margin:0}' +
    '.world-explorer__tiles{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '.world-explorer__header{flex-wrap:wrap}' +
    '.world-explorer__panel:not([data-compact]) .world-explorer__header{align-items:center}' +
    '.world-explorer__header>:first-child{flex:1 1 0}' +
    '.alux-designs{display:inline-flex;padding:.1875rem;border:1px solid var(--border-subtle,#8886);border-radius:999px}' +
    '.alux-designs button{min-height:2.25rem;padding:0 1rem;border:0;border-radius:999px;background:none;color:var(--muted-foreground,#555);' +
    'font:inherit;font-size:.875rem;font-weight:500;white-space:nowrap;cursor:pointer}' +
    '.alux-designs button:hover{color:var(--foreground,#111)}' +
    '.alux-designs [aria-pressed=true]{background:color-mix(in srgb,var(--foreground) 9%,transparent);color:var(--foreground,#111)}' +
    '.alux-designs button:focus-visible{outline:2px solid var(--primary,#111);outline-offset:2px}' +
    '[data-compact] .alux-designs{order:3;flex:1 1 100%}' +
    '[data-compact] .alux-designs button{flex:1;min-height:2.75rem;padding:0 .5rem}' +
    '@media print{.alux-design-switch{display:none}}';

  var button = document.createElement('button');
  button.type = 'button';
  button.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 8.5v-4h11v11h-4"/><path d="M4.5 8.5h11v11h-11z"/></svg><span></span>';
  var text = button.querySelector('span');
  var wide = window.matchMedia('(min-width: 1200px)');

  function showNew() {
    document.cookie = 'alux-design=new; path=/; max-age=31536000; samesite=lax; secure';
    window.location.reload();
  }
  button.addEventListener('click', showNew);

  function inLanguage(words) {
    return words[(root.lang || 'en').slice(0, 2)] || words.en;
  }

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
    var words = inLanguage(WORDS);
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

  /** Puts the two designs at the top of the World Explorer, each time it opens. */
  function simplify() {
    var head = document.querySelector('.world-explorer__header');
    if (!head) return;
    if (!head.querySelector('.alux-designs')) {
      var words = inLanguage(DESIGNS);
      var group = document.createElement('div');
      group.className = 'alux-designs';
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', words[0]);
      [1, 2].forEach(function (index) {
        var choice = document.createElement('button');
        choice.type = 'button';
        choice.textContent = words[index];
        choice.setAttribute('aria-pressed', String(index === 1));
        if (index === 2) choice.addEventListener('click', showNew);
        group.appendChild(choice);
      });
      head.insertBefore(group, head.lastElementChild);
    }
    // The hint is about the preview, which is gone; every language names the Enter key in it.
    // The same place can also say that a world is only light or only dark. That stays.
    var note = head.parentElement.querySelector('.world-explorer__note');
    if (note) note.toggleAttribute('data-hint', note.textContent.indexOf('Enter') !== -1);
  }

  // Without the preview one click is enough: it goes to the world, as a double click always did.
  document.addEventListener('click', function (event) {
    var tile = event.target.closest && event.target.closest('.world-tile');
    if (tile && event.detail < 2) {
      if (tile.hasAttribute('data-current')) document.querySelector('.world-explorer__header > button').click();
      else tile.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    }
    setTimeout(simplify, 60);
  });
  document.addEventListener('dblclick', function (event) {
    if (event.isTrusted && event.target.closest && event.target.closest('.world-tile')) event.stopPropagation();
  }, true);

  function start() {
    // After React has taken over the page, so that it finds what it expects.
    setTimeout(function () {
      document.head.appendChild(style);
      update();
      wide.addEventListener('change', update);
      // A new page brings a new header.
      new MutationObserver(function () {
        simplify();
        if (!button.isConnected || (wide.matches && button.parentElement === document.body)) update();
      }).observe(document.body, { childList: true, subtree: true });
      new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['lang'] });
      new MutationObserver(update).observe(document.head, { childList: true, subtree: true, characterData: true });
    }, 300);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
