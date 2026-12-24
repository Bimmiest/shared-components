/**
 * The contrast of the colour roles: the WCAG 2 formula, the reader of a token
 * file, and the pairs of a text or a control and the surface behind it, each
 * with its least contrast. An app that sets the roles again holds its own file
 * to the same pairs.
 */

/** One theme of the stylesheet. */
export type ThemeName = 'light' | 'dark';

/** The colour of each role in one theme, as `#rrggbb`. */
export type RoleColours = ReadonlyMap<string, string>;

/** A text or a control, the surface behind it, the least contrast, and where the pair is. */
export interface ContrastPair {
  readonly fore: string;
  readonly back: string;
  readonly least: number;
  readonly where: string;
}

/** 4.5 for text and 7 for body text (WCAG AA and AAA), 3 for a ring or the edge of a control (WCAG 1.4.11). */
export const PAIRS: readonly ContrastPair[] = [
  { fore: 'ink', back: 'ground', least: 7, where: 'Text on the page' },
  { fore: 'ink', back: 'surface', least: 7, where: 'Text on a panel' },
  { fore: 'ink', back: 'raised', least: 7, where: 'Text on a raised band' },
  { fore: 'ink', back: 'overlay', least: 7, where: 'Text on a menu or a dialog' },
  { fore: 'ink', back: 'tint', least: 7, where: 'Text on a row under the pointer' },
  { fore: 'ink', back: 'tint-strong', least: 7, where: 'Text on a selected row' },
  { fore: 'ink-muted', back: 'ground', least: 4.5, where: 'Muted text on the page' },
  { fore: 'ink-muted', back: 'surface', least: 4.5, where: 'Muted text on a panel' },
  { fore: 'ink-muted', back: 'raised', least: 4.5, where: 'Muted text on a raised band' },
  { fore: 'ink-muted', back: 'overlay', least: 4.5, where: 'Muted text on a menu or a dialog' },
  { fore: 'ink-muted', back: 'tint', least: 4.5, where: 'Muted text on a row under the pointer' },
  { fore: 'on-nav', back: 'nav', least: 7, where: 'Text of the navigation' },
  { fore: 'on-nav-muted', back: 'nav', least: 4.5, where: 'Muted text of the navigation' },
  { fore: 'on-nav', back: 'nav-active', least: 7, where: 'Text of the current item of the navigation' },
  { fore: 'on-action', back: 'action', least: 4.5, where: 'Primary button' },
  { fore: 'on-action', back: 'action-hover', least: 4.5, where: 'Primary button under the pointer' },
  { fore: 'link', back: 'ground', least: 4.5, where: 'Link on the page' },
  { fore: 'link', back: 'surface', least: 4.5, where: 'Link on a panel' },
  { fore: 'link', back: 'overlay', least: 4.5, where: 'Link on a menu or a dialog' },
  { fore: 'link', back: 'tint', least: 4.5, where: 'Link on a row under the pointer' },
  { fore: 'link', back: 'tint-strong', least: 4.5, where: 'Link on a selected row' },
  { fore: 'on-tint', back: 'tint', least: 4.5, where: 'Icon in a tile' },
  { fore: 'on-tint', back: 'tint-strong', least: 4.5, where: 'Selected tab' },
  { fore: 'live', back: 'surface', least: 3, where: 'Mark of what runs now, on a panel' },
  { fore: 'on-live', back: 'live', least: 3, where: 'Icon on the fill of what runs now' },
  { fore: 'on-live-soft', back: 'live-soft', least: 4.5, where: 'Badge of what runs now' },
  { fore: 'on-mark', back: 'mark', least: 4.5, where: 'Text on the fill of attention' },
  { fore: 'on-mark-soft', back: 'mark-soft', least: 4.5, where: 'Badge that needs a person' },
  { fore: 'danger', back: 'surface', least: 4.5, where: 'Danger text on a panel' },
  { fore: 'danger', back: 'danger-soft', least: 4.5, where: 'Badge of what stopped' },
  { fore: 'on-danger', back: 'danger', least: 4.5, where: 'Critical badge' },
  { fore: 'ring', back: 'ground', least: 3, where: 'Focus ring on the page' },
  { fore: 'ring', back: 'surface', least: 3, where: 'Focus ring on a panel' },
  { fore: 'ring', back: 'raised', least: 3, where: 'Focus ring on a raised band' },
  { fore: 'ring', back: 'overlay', least: 3, where: 'Focus ring on a menu or a dialog' },
  { fore: 'ring', back: 'tint', least: 3, where: 'Focus ring round a row that is a link' },
  { fore: 'ring-on-nav', back: 'nav', least: 3, where: 'Focus ring on the navigation' },
  { fore: 'ring-on-nav', back: 'nav-active', least: 3, where: 'Focus ring on the current item' },
  { fore: 'line-control', back: 'ground', least: 3, where: 'Edge of a control on the page' },
  { fore: 'line-control', back: 'surface', least: 3, where: 'Edge of a control on a panel' },
];

/** The relative luminance of a colour `#rrggbb` (WCAG 2.2, the definition of relative luminance). */
export function luminance(colour: string): number {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(colour);
  if (match === null) throw new Error(`Not a colour #rrggbb: ${colour}`);
  const [red = 0, green = 0, blue = 0] = match.slice(1).map((hex) => {
    const value = parseInt(hex, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast ratio of two colours, from 1 to 21 (WCAG 2.2, the definition of contrast ratio). */
export function contrast(one: string, other: string): number {
  const [high = 0, low = 0] = [luminance(one), luminance(other)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}

/** Each custom property of `css`, by its name without the dashes, with its value as it is written. */
export function customProperties(css: string): ReadonlyMap<string, string> {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  return new Map(
    [...withoutComments.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => [
      name,
      value.trim(),
    ]),
  );
}

/** A colour of the structure: a lightness, a chroma times the strength of the palette, and the hue of the palette. */
const STRUCTURE = /^oklch\(([\d.]+)% calc\(([\d.]+) \* var\(--strength\)\) var\(--hue\)\)$/;

/** The colour `#rrggbb` of an OKLCH colour (Ottosson's OKLab matrices). Throws for a colour that sRGB does not have. */
export function hexOf(lightness: number, chroma: number, hue: number): string {
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((value) => Math.round((value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055) * 255));
  if (channels.some((value) => !(value >= 0 && value <= 255))) {
    throw new Error(`Not in sRGB: oklch(${String(lightness)} ${String(chroma)} ${String(hue)})`);
  }
  return `#${channels.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

/** The colour that `value` is in `theme`: a colour, one of the structure, a `var()` of one, or a `light-dark()` of two. */
function resolve(properties: ReadonlyMap<string, string>, value: string, theme: ThemeName): string {
  const both = /^light-dark\((.+),\s*(.+)\)$/.exec(value);
  if (both !== null) {
    const [, light = '', dark = ''] = both;
    return resolve(properties, theme === 'light' ? light : dark, theme);
  }
  const structure = STRUCTURE.exec(value);
  if (structure !== null) {
    const [, lightness, chroma] = structure;
    const strength = Number(properties.get('strength'));
    return hexOf(Number(lightness) / 100, Number(chroma) * strength, Number(properties.get('hue')));
  }
  const reference = /^var\(--([a-z0-9-]+)\)$/.exec(value);
  if (reference === null) return value;
  const [, name = ''] = reference;
  const target = properties.get(name);
  if (target === undefined) throw new Error(`No token --${name}`);
  return resolve(properties, target, theme);
}

/** The colour of each role of `PAIRS` in `theme`, from the custom properties of the stylesheet `css`. */
export function roleColours(css: string, theme: ThemeName): RoleColours {
  const properties = customProperties(css);
  const roles = new Set(PAIRS.flatMap((pair) => [pair.fore, pair.back]));
  return new Map(
    [...roles].map((role) => {
      const value = properties.get(role);
      if (value === undefined) throw new Error(`No token --${role}`);
      return [role, resolve(properties, value, theme)];
    }),
  );
}

/** The contrast of `pair` with the colours `colours`. Throws when `colours` has no colour for a role of the pair. */
export function contrastOf(pair: ContrastPair, colours: RoleColours): number {
  const fore = colours.get(pair.fore);
  const back = colours.get(pair.back);
  if (fore === undefined || back === undefined) throw new Error(`No colour for ${pair.fore} or ${pair.back}`);
  return contrast(fore, back);
}
