import en from './en.json';
import pl from './pl.json';

function flatten(node: object, prefix = ''): [string, string][] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [[prefix + key, value] as [string, string]]
      : flatten(value as object, `${prefix}${key}.`),
  );
}

describe('translation dictionaries', () => {
  it('define the same keys in PL and EN', () => {
    const keys = (dictionary: object) =>
      flatten(dictionary)
        .map(([key]) => key)
        .sort();
    expect(keys(pl)).toEqual(keys(en));
  });

  it('contain no empty strings', () => {
    for (const [key, value] of [...flatten(en), ...flatten(pl)]) {
      expect(value.trim()).withContext(key).not.toBe('');
    }
  });
});
