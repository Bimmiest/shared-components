import { describe, expect, it } from 'vitest';
import { ICON_MOTIONS, ICON_PATHS } from './icons.ts';

describe('the icons', () => {
  it.each(Object.entries(ICON_PATHS))('draws %s with path commands only', (_name, path) => {
    expect(path).toMatch(/^M[\d\s.,MmLlHhVvCcSsQqAaZz-]+$/);
  });

  it('has a drawing for each icon that moves', () => {
    expect(Object.keys(ICON_MOTIONS).filter((name) => !(name in ICON_PATHS))).toEqual([]);
  });
});
