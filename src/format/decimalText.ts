const DECIMAL_TEXT = /^\s*([+-]?)(\d+)(?:\.(\d*))?\s*$/;
const ROUND_UP_FROM = '5';
const NO_DIGITS = '0';

/** A decimal string rounded to a fixed number of fraction digits, kept exact as text and bigint. */
export interface RoundedDecimal {
  negative: boolean;
  whole: bigint;
  fraction: string;
}

/** Rounds a decimal string half away from zero to `places` digits; undefined when it is not a decimal. */
export function roundDecimalText(text: string, places: number): RoundedDecimal | undefined {
  const match = DECIMAL_TEXT.exec(text);
  if (match === null) {return undefined;}
  const sign = String(match[1]);
  const wholeDigits = String(match[2]);
  const fractionDigits = match[3] ?? '';
  const kept = fractionDigits.slice(0, places).padEnd(places, NO_DIGITS);
  const roundUp = (fractionDigits[places] ?? NO_DIGITS) >= ROUND_UP_FROM;
  const scale = 10n ** BigInt(places);
  const scaled = BigInt(wholeDigits) * scale + BigInt(`${NO_DIGITS}${kept}`) + (roundUp ? 1n : 0n);
  const fraction = places === 0 ? '' : (scaled % scale).toString().padStart(places, NO_DIGITS);
  return { negative: sign === '-' && scaled !== 0n, whole: scaled / scale, fraction };
}
