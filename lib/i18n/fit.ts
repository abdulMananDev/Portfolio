/**
 * Roughly how wide a line is, in letter heights. Text inside drawings can't
 * wrap, so longer translations are measured with this and set smaller.
 */
const NARROW = /[\s.,:;!iIjltfr'’|\u064b-\u065f\u0900-\u0903\u093a-\u094f]/;
const WIDE = /[%«»mwMWшщжюмфыШЩЖЮМФЫ]/;

export const textWidth = (text: string) =>
  [...text].reduce(
    (sum, c) => sum + (NARROW.test(c) ? 0.33 : WIDE.test(c) ? 0.92 : 0.66),
    0,
  );

/** The biggest size, up to `size`, at which the text fits in `room` */
export const fitText = (text: string, size: number, room: number) =>
  Math.min(size, Math.floor(room / textWidth(text)));
