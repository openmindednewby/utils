import { roundDecimalText } from './decimalText';
import type { RoundedDecimal } from './decimalText';

const DEFAULT_PLACES = 2;
const DEFAULT_LOCALE = 'en';
const DIGIT_COUNT = 10;

/** Options for formatMoney: ISO 4217 currency, BCP 47 locale and the fraction digits to show. */
export interface FormatMoneyOptions {
  currency: string;
  locale: string;
  places?: number;
}

/** Formats a decimal money string for display without float maths; '' when the text is not a decimal. */
export function formatMoney(amount: string | null | undefined, options: FormatMoneyOptions): string {
  if (amount === null || amount === undefined) {return '';}
  const places = options.places ?? DEFAULT_PLACES;
  const rounded = roundDecimalText(amount, places);
  if (rounded === undefined) {return '';}
  const locale = options.locale !== '' ? options.locale : DEFAULT_LOCALE;
  try {
    return localeText(rounded, { ...options, locale, places });
  } catch {
    return plainText(rounded, options.currency);
  }
}

function localeText(rounded: RoundedDecimal, options: Required<FormatMoneyOptions>): string {
  const money = new Intl.NumberFormat(options.locale, {
    style: 'currency',
    currency: options.currency,
    minimumFractionDigits: options.places,
    maximumFractionDigits: options.places,
  });
  const digits = localDigits(options.locale);
  const probe = rounded.whole === 0n ? 1n : rounded.whole;
  return money
    .formatToParts(rounded.negative ? -probe : probe)
    .map((part) => partText(part, rounded, digits))
    .join('');
}

function partText(part: Intl.NumberFormatPart, rounded: RoundedDecimal, digits: string[]): string {
  if (part.type === 'fraction') {
    return Array.from(rounded.fraction, (digit) => String(digits[Number(digit)])).join('');
  }
  if (part.type === 'integer' && rounded.whole === 0n) {return String(digits[0]);}
  return part.value;
}

function localDigits(locale: string): string[] {
  const plain = new Intl.NumberFormat(locale, { useGrouping: false });
  return Array.from({ length: DIGIT_COUNT }, (_, digit) => plain.format(digit));
}

function plainText(rounded: RoundedDecimal, currency: string): string {
  const sign = rounded.negative ? '-' : '';
  const fraction = rounded.fraction !== '' ? `.${rounded.fraction}` : '';
  return `${sign}${rounded.whole.toString()}${fraction} ${currency}`;
}
