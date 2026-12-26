const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

/**
 * Short names as one line of text. The comma follows the names and not the
 * page, because a study that is not translated is English on every page.
 */
export const listText = (names: string[]) =>
  names.join(names.some((name) => ARABIC_SCRIPT.test(name)) ? '، ' : ', ');
