import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { customProperties } from './contrast.ts';

/** The checks of docs/design-rules.md that read the styles. They run from the root of the repository. */
const TOKENS = customProperties(readFileSync('src/tokens.css', 'utf8'));
const COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(|\b(?:oklch|oklab|lab|lch)\(/i;

const styles = readdirSync('src')
  .filter((file) => file.endsWith('.svelte') || file === 'base.css')
  .map((file) => {
    const text = readFileSync(`src/${file}`, 'utf8');
    return [file, file === 'base.css' ? text : (/<style>([\s\S]*)<\/style>/.exec(text)?.[1] ?? '')] as const;
  });

describe('the style of each component', () => {
  it.each(styles)('%s has no colour of its own', (_file, css) => {
    expect(css).not.toMatch(COLOUR);
  });

  it.each(styles)('%s names only tokens that tokens.css has', (_file, css) => {
    const names = [...css.matchAll(/var\(--([a-z0-9-]+)/g)].map(([, name = '']) => name);

    expect(names.filter((name) => !TOKENS.has(name))).toEqual([]);
  });

  it.each(styles)('%s takes each font size from the scale, or relative to its text', (_file, css) => {
    const sizes = [...css.matchAll(/font-size:\s*([^;]+);/g)].map(([, size = '']) => size);

    expect(sizes.filter((size) => !/^var\(--text-[a-z0-9]+\)$|^[\d.]+em$/.test(size))).toEqual([]);
  });

  it.each(styles)('%s takes its space from the scale, or a hairline', (_file, css) => {
    const sizes = [...css.matchAll(/(?:^|[\s;{])(?:gap|(?:margin|padding)[a-z-]*):\s*([^;]+);/g)].flatMap(
      ([, value = '']) => [...value.matchAll(/-?[\d.]+px/g)].map(([size]) => Math.abs(Number.parseFloat(size))),
    );

    expect(sizes.filter((size) => ![1, 4, 8, 12, 16, 24, 32].includes(size))).toEqual([]);
  });

  it.each(styles.filter(([, css]) => css.includes('cursor: pointer')))(
    '%s is 44 px on a touch screen',
    (_file, css) => {
      expect(css).toMatch(/@media \(pointer: coarse\) \{\s*\.[a-z-]+ \{\s*min-height: 44px;/);
    },
  );

  it('is a check that finds a colour', () => {
    expect(['color: #fff', 'color: rgb(0 0 0)', 'color: var(--ink)'].map((css) => COLOUR.test(css))).toEqual([
      true,
      true,
      false,
    ]);
  });
});

describe('the gallery', () => {
  const gallery = readFileSync('gallery/Gallery.svelte', 'utf8');

  it.each(styles.map(([file]) => file).filter((file) => file.endsWith('.svelte')))('shows %s', (file) => {
    expect(gallery).toContain(`<${file.replace('.svelte', '')}`);
  });
});

describe('the type scale', () => {
  it('has steps that are each larger than the step before', () => {
    const steps = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].map((step) =>
      Number.parseFloat(TOKENS.get(`text-${step}`) ?? 'NaN'),
    );

    expect(steps).toEqual([11, 12, 13, 14, 16, 20, 24, 30]);
  });
});
