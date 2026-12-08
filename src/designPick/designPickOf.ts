/** The option a design pick shows: a known override wins, anything else falls back to the pick's default. */
export function designPickOf<K extends string, O extends string>(
  key: K,
  defaults: Readonly<Record<K, O>>,
  options: readonly O[],
  overrides: Readonly<Partial<Record<string, string>>> = {},
): O {
  const asked = overrides[key];
  return options.find((option) => option === asked) ?? defaults[key];
}
