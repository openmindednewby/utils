import { designPickOf } from './designPickOf';

const OPTIONS = ['A', 'B', 'C'] as const;
type Option = (typeof OPTIONS)[number];
const DEFAULTS: Record<'start' | 'link', Option> = { start: 'A', link: 'B' };

describe('designPickOf', () => {
  it('with no override, returns the default of the pick', () => {
    const result = designPickOf('link', DEFAULTS, OPTIONS);

    expect(result).toBe('B');
  });

  it('with a known override, returns the override', () => {
    const result = designPickOf('start', DEFAULTS, OPTIONS, { start: 'C' });

    expect(result).toBe('C');
  });

  it('with an unknown override, falls back to the default', () => {
    const result = designPickOf('start', DEFAULTS, OPTIONS, { start: 'Z' });

    expect(result).toBe('A');
  });

  it('with an override for another pick, keeps this pick at its default', () => {
    const result = designPickOf('link', DEFAULTS, OPTIONS, { start: 'C' });

    expect(result).toBe('B');
  });
});
