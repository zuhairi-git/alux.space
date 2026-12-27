/**
 * How the works hang on the wall. The rhythm is the same whatever is asked for
 * (all works, one group, a few found by their name): a large picture and a
 * small one, then the other way round, three upright ones, one alone with much
 * wall around it. Two neighbouring rows never look the same.
 *
 * The wall has 12 columns, on a phone 6. gallery.css reads the places as custom
 * properties.
 */
export type Shape = 'wide' | 'tall' | 'door';

export interface Hanging {
  shape: Shape;
  /** Large when it hangs alone. */
  grand?: boolean;
}

/** From one line of the grid to another. */
type Span = readonly [from: number, to: number];

export interface Place {
  span: Span;
  row: number;
  /** It begins beside the title of its group and reaches into the next row. */
  beside: boolean;
  /** How much lower than its neighbour, in steps. */
  drop: number;
  /** 0 on the wall, 1 closest to you: it moves faster when you walk by. */
  near: number;
  large: boolean;
  phone: Span;
  phoneRow: number;
  phoneDrop: boolean;
}

type Spot = Pick<Place, 'span' | 'drop' | 'near'> & { large?: boolean };
const spot = (from: number, to: number, drop: number, near: number, large = false): Spot => ({ span: [from, to], drop, near, large });

const LARGE_SMALL = [spot(1, 8, 0, 0.1, true), spot(9, 13, 3, 0.9)];
const SMALL_LARGE = [spot(1, 5, 2, 0.8), spot(6, 13, 0, 0.15, true)];
const TALL_LARGE = [spot(2, 5, 2, 0.85), spot(6, 13, 0, 0.1, true)];
const LARGE_TALL = [spot(1, 8, 0, 0.15, true), spot(9, 12, 1, 1)];
const TWO_TALL = [spot(3, 6, 0, 0.3), spot(8, 11, 2, 0.95)];
const THREE_TALL = [spot(2, 5, 1, 0.35), spot(6, 9, 3, 1), spot(10, 13, 0, 0.6)];
const ALONE = { large: spot(3, 12, 0, 0.2, true), opening: spot(5, 13, 0, 0.15, true), small: spot(7, 12, 0, 0.6), tall: spot(5, 8, 0, 0.5) };
const DOOR = spot(2, 13, 0, 0.1, true);

/** How many upright ones follow each other from here. */
const upright = (works: readonly Hanging[], from: number) => {
  let count = 0;
  while (works[from + count]?.shape === 'tall') count++;
  return count;
};

/** On a phone: wide ones over the whole width or nearly, upright ones two by two. */
function onPhone(works: readonly Hanging[]): Pick<Place, 'phone' | 'phoneRow' | 'phoneDrop'>[] {
  const places: Pick<Place, 'phone' | 'phoneRow' | 'phoneDrop'>[] = [];
  let row = 0;
  let wide = 0;
  for (let index = 0; index < works.length; index++) {
    row++;
    if (works[index].shape !== 'tall') {
      const full = works[index].grand || works[index].shape === 'door' || wide % 2 === 0;
      places.push({ phone: full ? [1, 7] : wide % 4 === 1 ? [2, 7] : [1, 6], phoneRow: row, phoneDrop: false });
      wide++;
    } else if (upright(works, index) % 2) {
      places.push({ phone: [2, 6], phoneRow: row, phoneDrop: false });
    } else {
      places.push({ phone: [1, 4], phoneRow: row, phoneDrop: false }, { phone: [4, 7], phoneRow: row, phoneDrop: true });
      index++;
    }
  }
  return places;
}

/** `titled`: a large title stands at the start of the first row, so that row is hung around it. */
export function hang(works: readonly Hanging[], titled = false): Place[] {
  const rows: Spot[][] = [];
  let pairs = titled ? 1 : 0;
  for (let index = 0; index < works.length; index += rows[rows.length - 1].length) {
    const [{ shape, grand }, next] = [works[index], works[index + 1]?.shape];
    const tall = upright(works, shape === 'tall' ? index : index + 1);
    if (shape === 'door') rows.push([DOOR]);
    else if (shape === 'tall') rows.push(tall >= 3 ? THREE_TALL : tall === 2 ? TWO_TALL : next === 'wide' ? TALL_LARGE : [ALONE.tall]);
    else if (next === 'wide' && !grand && !works[index + 1].grand) rows.push(pairs++ % 2 ? SMALL_LARGE : LARGE_SMALL);
    // Two upright ones between two wide ones: one goes to each.
    else if (tall % 3 === 1 || (tall === 2 && works[index + 3]?.shape === 'wide')) rows.push(LARGE_TALL);
    else rows.push([titled && !index ? ALONE.opening : grand || works.length === 1 ? ALONE.large : ALONE.small]);
  }

  const phone = onPhone(works);
  return rows
    .flatMap((spots, row) => {
      const last = spots[spots.length - 1];
      return spots.map((each) => {
        const beside = titled && !row && each === last && each.span[0] > 4;
        // Under the title there is nothing to hang lower than.
        return { ...each, large: Boolean(each.large), drop: titled && !row ? 0 : each.drop, row: beside ? 1 : row + (titled ? 2 : 1), beside };
      });
    })
    .map((place, index) => ({ ...place, ...phone[index] }));
}
