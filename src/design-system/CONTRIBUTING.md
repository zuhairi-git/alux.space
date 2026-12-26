# Contributing to the design system

How to change a token, a component or a page of `/design`. The rules themselves
are in [CONVENTIONS.md](./CONVENTIONS.md).

```bash
npm run dev     # the site; the design system is on /design
npm run lint    # includes the four design-system rules
```

## Change a token

1. Look for an existing token first. A new one needs a use that none of them has.
2. Write the value in `tokens.css`. A colour needs one for light and one for dark;
   everything else needs one.
3. Give it a Tailwind name in `tailwind.config.js` if components should use it as
   a class.
4. Give it a value in `worlds/base.css` if the other worlds need their own.
5. Show it on `/design`: colours in `src/app/design/sections/foundations/Colors.tsx`,
   spaces and lines in `Spacing.tsx` and `Rules.tsx`.

`tokens.ts` is only for motion values that Framer Motion needs as numbers.

## Add a component

1. Check that no existing one does the job with a new variant.
2. Write it in `src/components/ui`, with tokens and type roles only.
3. Describe it in `components.ts`:

   ```ts
   {
     name: 'Mark',
     path: 'src/components/ui/Mark.tsx',
     category: 'primitive', // primitive | composite | section | layout | a11y
     props: [{ name: 'animate', type: 'boolean', default: 'false', description: 'Draw the stroke once, on arrival' }],
     tokens: ['--mark', '--mark-ink'],
     a11y: ['mark element'],
     variants: [],
   }
   ```

4. Export it from `index.ts` if more than one part of the site uses it.
5. Add a section with live samples in `src/app/design/sections/components`.
6. List the section in `src/app/design/registry.ts`. The sidebar and the overview
   read that file.

An icon used for the first time needs `npm run icons`.

## Add a page of its own

For something too large for a section, like the case-study kit.

1. Create `src/app/design/<name>/page.tsx` and start it with `PageTitle`.
2. List it in `src/app/design/registry.ts` with its address.

## Before it is done

- `npm run lint` and `npx tsc --noEmit` pass.
- It works at 1440, 768 and 390px, in light and in dark.
- It works in English and in Arabic, where the page runs from right to left.
- It works with the keyboard alone, and the focus is always visible.
- With less motion switched on, nothing moves.
- It can be read in the other four worlds.
