# Contributing to the design system

How to change a token, a component or a page of `/design`. The rules themselves
are in [CONVENTIONS.md](./CONVENTIONS.md).

```bash
npm run dev     # the site; the design system is on /design
npm run lint    # includes the four design-system rules
```

## Change a token

1. Look for an existing token first. A new one needs a use that none of them has.
2. Write the value in `tokens.css`. A colour of a world goes in
   `worlds/scenes.css`, in the light and in the dark block of every world, and
   `tokens.css` gives it a role.
3. Give it a Tailwind name in `tailwind.config.js` if components should use it as
   a class.
4. Give it a value in `worlds/<name>.css` if a world needs its own, and in
   `worlds/base.css` if the app prototypes do.
5. Show it on `/design`: colours in `src/app/design/sections/foundations/Colors.tsx`,
   spaces and lines in `Spacing.tsx`.

`tokens.ts` is only for motion values that Framer Motion needs as numbers.

## Add a component

1. Check that no existing one does the job with a new variant.
2. Write it in `src/components/ui`, with tokens and type roles only.
3. Describe it in `components.ts`:

   ```ts
   {
     name: 'Mark',
     path: 'src/components/ui/Mark.tsx',
     category: 'primitive', // primitive | composite | space | section | a11y | layout
     does: 'The phrase that matters, in the accent colour.',
     props: [{ name: 'animate', type: 'boolean', default: 'false', description: 'The colour comes up once, when the phrase appears' }],
     a11y: ['mark element'],
   }
   ```

4. Export it from `index.ts` if more than one part of the site uses it.
5. Add a section with live samples in `src/app/design/sections/components`.
6. List the section in `src/app/design/sections.ts`, which the sidebar and the
   overview read, and connect the two in `registry.ts`.

An icon used for the first time needs `npm run icons`.

## Add a page of its own

For something too large for a section, like the case-study kit.

1. Create `src/app/design/<name>/page.tsx` and start it with `PageTitle`.
2. List it in `src/app/design/sections.ts` with its address.

## Before it is done

- `npm run lint` and `npx tsc --noEmit` pass.
- It works at 1440, 768 and 390px, in light and in dark.
- It works in English and in Arabic, where the page runs from right to left.
- It works with the keyboard alone, and the focus is always visible.
- With less motion switched on, nothing moves.
- It can be read in all four worlds.
