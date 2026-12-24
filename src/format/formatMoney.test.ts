import { formatMoney } from './formatMoney';

const EUR_EN = { currency: 'EUR', locale: 'en' };

describe('formatMoney', () => {
  it('with a whole-cent amount, shows two places and grouping', () => {
    const text = formatMoney('1234.5', EUR_EN);

    expect(text).toBe('€1,234.50');
  });

  it('with four places, shows a unit price to four places', () => {
    const text = formatMoney('1.75', { ...EUR_EN, places: 4 });

    expect(text).toBe('€1.7500');
  });

  it('with a half cent that a float would round down, rounds half away from zero', () => {
    const text = formatMoney('2.005', EUR_EN);

    expect(text).toBe('€2.01');
  });

  it('with a credit amount, keeps the minus sign', () => {
    const text = formatMoney('-0.50', EUR_EN);

    expect(text).toBe('-€0.50');
  });

  it('with a negative amount that rounds to zero, drops the minus sign', () => {
    const text = formatMoney('-0.001', EUR_EN);

    expect(text).toBe('€0.00');
  });

  it('with more digits than a float holds, keeps every digit', () => {
    const text = formatMoney('12345678901234567.89', EUR_EN);

    expect(text).toBe('€12,345,678,901,234,567.89');
  });

  it('with a German locale, uses its separators and symbol position', () => {
    const text = formatMoney('1234.5', { currency: 'EUR', locale: 'de-DE' });

    expect(text).toBe('1.234,50\u00A0€');
  });

  it('with an empty locale, falls back to English', () => {
    const text = formatMoney('3', { currency: 'EUR', locale: '' });

    expect(text).toBe('€3.00');
  });

  it('with zero places, shows a whole amount', () => {
    const text = formatMoney('9.6', { ...EUR_EN, places: 0 });

    expect(text).toBe('€10');
  });

  it('with a currency Intl refuses, returns the plain amount and code', () => {
    const text = formatMoney('-7.1', { currency: 'NOT-A-CODE', locale: 'en' });

    expect(text).toBe('-7.10 NOT-A-CODE');
  });

  it('with a currency Intl refuses and zero places, returns the whole amount and code', () => {
    const text = formatMoney('7', { currency: 'NOT-A-CODE', locale: 'en', places: 0 });

    expect(text).toBe('7 NOT-A-CODE');
  });

  it('with text that is not a decimal, returns an empty string', () => {
    const text = formatMoney('12,50', EUR_EN);

    expect(text).toBe('');
  });

  it('with no amount, returns an empty string', () => {
    const text = formatMoney(null, EUR_EN);

    expect(text).toBe('');
  });

  it('with an undefined amount, returns an empty string', () => {
    const text = formatMoney(undefined, EUR_EN);

    expect(text).toBe('');
  });
});
