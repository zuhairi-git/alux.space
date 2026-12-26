import type PptxGenJS from 'pptxgenjs';

type Library = typeof PptxGenJS;

/**
 * The library's module build imports `node:fs`, which webpack cannot bundle
 * for a browser. Its ready-made browser file has no such problem, so that is
 * served as a file of its own and loaded as a script when it is needed.
 */
export function loadPptxGen(): Promise<Library> {
  const global = window as typeof window & { PptxGenJS?: Library };
  if (global.PptxGenJS) return Promise.resolve(global.PptxGenJS);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(
      '../../../../../node_modules/pptxgenjs/dist/pptxgen.bundle.js',
      import.meta.url,
    ).href;
    script.onload = () => (global.PptxGenJS ? resolve(global.PptxGenJS) : reject(new Error('PptxGenJS is missing')));
    script.onerror = () => {
      script.remove();
      reject(new Error('PptxGenJS did not load'));
    };
    document.head.append(script);
  });
}
