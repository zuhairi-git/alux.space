/**
 * ESLint rule: no-arbitrary-type
 *
 * Keeps text on the type scale. A font size chosen by hand (`text-[10px]`)
 * arrives without a line height, tracking or weight, drifts from its
 * neighbours, and is usually too small. The scale in
 * src/design-system/tokens.css §3 has a role for every case; use it through
 * the `type-*` utilities or <Text> / <Heading> / <Prose>.
 *
 * Checks class strings (string literals and template literals) for:
 *
 *   sizes     text-[10px]  text-[0.72rem]  text-[clamp(…)]  text-[length:1.1rem]
 *             (colours such as text-[var(--foreground)] are left alone, and so
 *             is a size read from a component token: text-[length:var(--btn-…)])
 *   weights   font-extrabold  font-black  font-[650]
 *             (the scale stops at 700, and so does the Arabic face)
 *   families  font-poppins  font-roboto  font-tajawal  font-[family-name:…]
 *             (use the role: font-heading, font-body, font-mono)
 *   tracking  tracking-[0.2em]          — off by default
 *   leading   leading-[1.1]             — off by default
 *
 * `tracking` and `leading` are switched on per surface as each one adopts the
 * scale; see REDESIGN_STRATEGY.md §3.8.
 *
 * Options: [{ sizes, weights, families, tracking, leading }] — all booleans.
 */

// A class token starts at the beginning of the string, after whitespace, or
// after a variant prefix (md:, hover:, rtl:, …).
const START = String.raw`(?:^|[\s:])`;

const CHECKS = {
  sizes: {
    // text-[…] whose value is a length rather than a colour.
    pattern: new RegExp(
      START + String.raw`(text-\[(?:length:(?!var\()|[\d.]|clamp\(|calc\(|min\(|max\()[^\]]*\])`,
      'g'
    ),
    messageId: 'size',
  },
  weights: {
    pattern: new RegExp(START + String.raw`(font-(?:extrabold|black|\[\d+\]))(?![\w-])`, 'g'),
    messageId: 'weight',
  },
  families: {
    pattern: new RegExp(
      START + String.raw`(font-(?:poppins|roboto|tajawal)(?![\w-])|font-\[family-name:[^\]]*\])`,
      'g'
    ),
    messageId: 'family',
  },
  tracking: {
    pattern: new RegExp(START + String.raw`(tracking-\[[^\]]*\])`, 'g'),
    messageId: 'tracking',
  },
  leading: {
    pattern: new RegExp(START + String.raw`(leading-\[[^\]]*\])`, 'g'),
    messageId: 'leading',
  },
};

const DEFAULTS = { sizes: true, weights: true, families: true, tracking: false, leading: false };

/** Suggest the role closest to a hand-picked size. */
function nearestRole(cls) {
  const m = cls.match(/text-\[(?:length:)?([\d.]+)(px|rem|em)?\]/);
  if (!m) return 'the matching type-* role';
  const px = m[2] === 'px' || !m[2] ? parseFloat(m[1]) : parseFloat(m[1]) * 16;
  if (px <= 12) return 'type-micro (12px, the smallest size) or type-ui-meta';
  if (px <= 13) return 'type-caption or type-ui-label';
  if (px <= 14) return 'type-body-sm or type-ui-body';
  if (px <= 16) return 'type-body or type-ui-heading';
  if (px <= 19) return 'type-lead or type-h4';
  if (px <= 24) return 'type-h3 or type-ui-title';
  if (px <= 32) return 'type-h2';
  if (px <= 48) return 'type-h1';
  return 'type-display';
}

/** @type {import('eslint').Rule.RuleModule} */
const rule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Keep text on the type scale: no hand-picked sizes, weights or families.',
    },
    messages: {
      size:
        '"{{cls}}" is a hand-picked font size. Use {{role}} (see src/design-system/typography.css), or <Text> / <Heading>.',
      weight:
        '"{{cls}}" is heavier than the type scale allows. The heaviest weight is font-bold (700), which is also the heaviest the Arabic face has.',
      family:
        '"{{cls}}" names a typeface directly. Use the role instead: font-heading, font-body or font-mono (roles switch to the Arabic face automatically).',
      tracking:
        '"{{cls}}" is hand-picked letter spacing. Tracking comes with the type role; for a label use type-kicker.',
      leading:
        '"{{cls}}" is a hand-picked line height. Line height comes with the type role (type-*).',
    },
    schema: [
      {
        type: 'object',
        properties: {
          sizes: { type: 'boolean' },
          weights: { type: 'boolean' },
          families: { type: 'boolean' },
          tracking: { type: 'boolean' },
          leading: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
  },

  create(context) {
    const filename = context.filename ?? context.getFilename?.() ?? '';
    const normalized = filename.replace(/\\/g, '/');

    if (!normalized.includes('/src/components/') && !normalized.includes('/src/app/')) {
      return {};
    }

    const options = { ...DEFAULTS, ...(context.options[0] || {}) };
    const active = Object.keys(CHECKS).filter((key) => options[key]);

    function checkString(node, value) {
      if (typeof value !== 'string' || value.indexOf('[') === -1 && value.indexOf('font-') === -1) {
        return;
      }
      for (const key of active) {
        const { pattern, messageId } = CHECKS[key];
        pattern.lastIndex = 0;
        let match;
        while ((match = pattern.exec(value)) !== null) {
          const cls = match[1];
          context.report({
            node,
            messageId,
            data: messageId === 'size' ? { cls, role: nearestRole(cls) } : { cls },
          });
        }
      }
    }

    return {
      Literal(node) {
        checkString(node, node.value);
      },
      TemplateLiteral(node) {
        for (const quasi of node.quasis) {
          checkString(node, quasi.value.raw);
        }
      },
    };
  },
};

module.exports = rule;
