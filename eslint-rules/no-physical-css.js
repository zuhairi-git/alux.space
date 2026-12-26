/**
 * ESLint rule: no-physical-css
 *
 * Arabic and Persian pages run right to left. A class that names a side
 * (`ml-4`, `left-0`, `text-right`, `rounded-l-xl`) stays on that side and
 * breaks there; its logical twin (`ms-4`, `start-0`, `text-end`,
 * `rounded-s-xl`) follows the reading direction.
 *
 * Checks class strings (string literals and template literals). Two uses are
 * left alone because they are the same in both directions:
 *
 *   left-1/2, -translate-x-1/2     centring
 *   ltr:… and rtl:…                a side chosen for one direction on purpose
 *
 * Autofixed: every class it reports has exactly one logical twin.
 */

const TWINS = {
  ml: 'ms', mr: 'me', pl: 'ps', pr: 'pe',
  'scroll-ml': 'scroll-ms', 'scroll-mr': 'scroll-me', 'scroll-pl': 'scroll-ps', 'scroll-pr': 'scroll-pe',
  left: 'start', right: 'end',
  'border-l': 'border-s', 'border-r': 'border-e',
  'rounded-l': 'rounded-s', 'rounded-r': 'rounded-e',
  'rounded-tl': 'rounded-ss', 'rounded-tr': 'rounded-se', 'rounded-bl': 'rounded-es', 'rounded-br': 'rounded-ee',
  'text-left': 'text-start', 'text-right': 'text-end',
  'float-left': 'float-start', 'float-right': 'float-end',
  'clear-left': 'clear-start', 'clear-right': 'clear-end',
};

/** Classes that exist without a value, such as `border-l`. */
const BARE = /^(?:border|rounded|text|float|clear)-/;
/** Classes that never take one. */
const WORD = /^(?:text|float|clear)-/;

const NAMES = Object.keys(TWINS).sort((a, b) => b.length - a.length).join('|');
const TOKEN = new RegExp(String.raw`(^|\s)((?:[^\s:]+:)*)(!?-?)(${NAMES})(-[^\s]+)?(?=\s|$)`, 'g');
const VALUE = /^-(?:\d|px$|full$|auto$|none$|sm$|md$|lg$|xl$|\d?xl$|\[|\()/;

function find(text) {
  const found = [];
  for (const match of text.matchAll(TOKEN)) {
    const [, space, variants, sign, name, value = ''] = match;
    if (/(?:^|:)(?:ltr|rtl):/.test(variants)) continue;
    if (WORD.test(name) ? value : value ? !VALUE.test(value) && !/^border/.test(name) : !BARE.test(name)) continue;
    if (/^-1\/2!?$/.test(value)) continue;
    const start = match.index + space.length + variants.length + sign.length;
    found.push({ start, name, cls: `${sign}${name}${value}`, twin: `${sign}${TWINS[name]}${value}` });
  }
  return found;
}

module.exports = {
  meta: {
    type: 'problem',
    fixable: 'code',
    docs: { description: 'Use logical (start/end) classes so right-to-left pages mirror' },
    messages: { physical: '"{{cls}}" does not mirror in Arabic or Persian. Use "{{twin}}".' },
    schema: [],
  },
  create(context) {
    const report = (node, raw, offset) => {
      for (const { start, name, cls, twin } of find(raw)) {
        const from = node.range[0] + offset + start;
        context.report({
          node,
          messageId: 'physical',
          data: { cls, twin },
          fix: (fixer) => fixer.replaceTextRange([from, from + name.length], TWINS[name]),
        });
      }
    };
    return {
      Literal(node) {
        if (typeof node.value === 'string') report(node, node.raw.slice(1, -1), 1);
      },
      TemplateElement(node) {
        report(node, node.value.raw, 1);
      },
    };
  },
};
