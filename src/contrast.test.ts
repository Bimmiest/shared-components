import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrast, contrastOf, customProperties, luminance, PAIRS, roleColours } from './contrast.ts';

// From the root of the repository, where the tests run.
const TOKENS = readFileSync('src/tokens.css', 'utf8');

describe('the WCAG formula', () => {
  it.each([
    ['#000000', 0],
    ['#ffffff', 1],
    ['#808080', 0.2158605001138992],
  ])('gives %s the relative luminance %d', (colour, value) => {
    expect(luminance(colour)).toBeCloseTo(value, 10);
  });

  it('gives black on white 21, the same colour 1, and the same ratio in each order', () => {
    expect(contrast('#000000', '#ffffff')).toBe(21);
    expect(contrast('#41506c', '#41506c')).toBe(1);
    expect(contrast('#df8623', '#ffffff')).toBeCloseTo(contrast('#ffffff', '#df8623'), 10);
  });

  it.each(['red', '#fff', '#12345g', 'var(--x)'])('refuses %j, which is not a colour #rrggbb', (colour) => {
    expect(() => luminance(colour)).toThrow();
  });
});

describe('the reader of the tokens', () => {
  const css = ':root { --step: #101010; --ink: light-dark(var(--step), #e0e0e0); --paper: var(--gone); }';

  it('gives a role its value in each theme, through a reference', () => {
    const all = PAIRS.flatMap(({ fore, back }) => [fore, back]).map((role) => `--${role}: #ffffff;`);
    const page = `${all.join('')}--step: #101010; --ink: light-dark(var(--step), #e0e0e0);`;

    expect(roleColours(page, 'light').get('ink')).toBe('#101010');
    expect(roleColours(page, 'dark').get('ink')).toBe('#e0e0e0');
  });

  it('refuses a role that is not there, and a reference to a token that is not there', () => {
    expect(() => roleColours(css, 'light')).toThrow();
    expect(() => roleColours(TOKENS.replace(/--ring: .*;/, '--ring: var(--gone);'), 'light')).toThrow();
  });

  it('gives no contrast for a pair with a role that has no colour', () => {
    const colours = roleColours(TOKENS, 'light');

    expect(() => contrastOf({ fore: 'ink', back: 'paper', least: 7, where: 'A test' }, colours)).toThrow();
    expect(() => contrastOf({ fore: 'paper', back: 'ink', least: 7, where: 'A test' }, colours)).toThrow();
  });

  it('reads no token from a comment', () => {
    expect(customProperties('/* --ink: #ffffff; */ --ink: #000000;').get('ink')).toBe('#000000');
  });
});

describe.each(['light', 'dark'] as const)('the %s theme', (theme) => {
  const colours = roleColours(TOKENS, theme);

  it.each(PAIRS.map((pair) => [pair.where, pair] as const))('keeps the contrast of %s', (_where, pair) => {
    expect(contrastOf(pair, colours)).toBeGreaterThanOrEqual(pair.least);
  });
});
