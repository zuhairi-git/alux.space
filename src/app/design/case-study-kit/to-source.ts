const quote = (text: string) => `'${JSON.stringify(text).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'")}'`;

const key = (name: string) => (/^[a-z_$][\w$]*$/i.test(name) ? name : quote(name));

/** Prints a value the way it is written in a content file. Anything that fits stays on one line. */
export function toSource(value: unknown, indent = ''): string {
  if (typeof value === 'string') return quote(value);
  if (typeof value !== 'object' || value === null) return String(value);

  const inner = `${indent}  `;
  const list = Array.isArray(value);
  const parts = list
    ? value.map((item) => toSource(item, inner))
    : Object.entries(value).map(([name, item]) => `${key(name)}: ${toSource(item, inner)}`);

  const oneLine = list ? `[${parts.join(', ')}]` : parts.length ? `{ ${parts.join(', ')} }` : '{}';
  if (!oneLine.includes('\n') && indent.length + oneLine.length <= 100) return oneLine;
  const [open, close] = list ? '[]' : '{}';
  return `${open}\n${parts.map((part) => `${inner}${part},\n`).join('')}${indent}${close}`;
}
