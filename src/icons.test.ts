import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ICON_MOTIONS, ICON_PATHS } from './icons.ts';

describe('the icons', () => {
  it.each(Object.entries(ICON_PATHS))('draws %s with path commands only', (_name, path) => {
    expect(path).toMatch(/^M[\d\s.,MmLlHhVvCcSsQqAaZz-]+$/);
  });

  it('has a drawing for each icon that moves', () => {
    expect(Object.keys(ICON_MOTIONS).filter((name) => !(name in ICON_PATHS))).toEqual([]);
  });

  it('has one keyframe for each motion, only for a person who does not ask for less motion', () => {
    const source = readFileSync('src/Icon.svelte', 'utf8');
    const [still = '', moving = ''] = source
      .slice(source.indexOf('<style>'))
      .split('@media (prefers-reduced-motion: no-preference)');
    const motions = [...new Set(Object.values(ICON_MOTIONS))].sort();

    expect(still).not.toContain('animation');
    expect([...moving.matchAll(/\.icon\[data-motion='([a-z]+)'\]/g)].map(([, name]) => name).sort()).toEqual(motions);
    expect(moving.match(/@keyframes/g)).toHaveLength(motions.length);
  });
});
