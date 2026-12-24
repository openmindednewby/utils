import { roundDecimalText } from './decimalText';

describe('roundDecimalText', () => {
  it('with a carry into the whole part, returns the next whole number', () => {
    const rounded = roundDecimalText('0.995', 2);

    expect(rounded).toEqual({ negative: false, whole: 1n, fraction: '00' });
  });

  it('with a plus sign and no fraction, pads the fraction', () => {
    const rounded = roundDecimalText('+4', 3);

    expect(rounded).toEqual({ negative: false, whole: 4n, fraction: '000' });
  });

  it('with an exponent, returns undefined', () => {
    const rounded = roundDecimalText('1e3', 2);

    expect(rounded).toBeUndefined();
  });
});
