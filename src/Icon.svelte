<script lang="ts">
  import { ICON_PATHS, type IconName } from './icons.ts';

  /**
   * One line icon. It takes the colour of its text. `motion` names a short
   * movement (`ICON_MOTIONS`) that the icon makes once when the link or
   * button around it is under the pointer or has the focus, or is the current
   * page. At rest it does not move, and with `prefers-reduced-motion: reduce`
   * it never moves.
   */
  let { name, size = 18, motion }: { name: IconName; size?: number; motion?: string } = $props();
</script>

<!-- Decorative: the control or the text next to an icon gives its name. -->
<svg
  class="icon"
  data-motion={motion}
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
>
  <path d={ICON_PATHS[name]} />
</svg>

<style>
  .icon {
    flex: none;
    display: block;
  }

  @media (prefers-reduced-motion: no-preference) {
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='tilt'] {
      animation: tilt 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='pop'] {
      animation: pop-glyph 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='swing'] {
      animation: swing 420ms ease-in-out;
      transform-origin: 50% 12%;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='slide'] {
      animation: slide 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='shift'] {
      animation: shift 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='plug'] {
      animation: plug 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='nod'] {
      animation: nod 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='stretch'] {
      animation: stretch 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='bob'] {
      animation: bob 420ms ease-in-out;
    }
    :global(:is(a, button):is(:hover, :focus-visible, [aria-current='page'])) .icon[data-motion='twinkle'] {
      animation: twinkle 420ms ease-in-out;
    }
    @keyframes tilt {
      40% {
        transform: rotate(-14deg) scale(1.08);
      }
      70% {
        transform: rotate(6deg);
      }
    }
    @keyframes pop-glyph {
      40% {
        transform: scale(1.16);
      }
    }
    @keyframes swing {
      25% {
        transform: rotate(16deg);
      }
      50% {
        transform: rotate(-12deg);
      }
      75% {
        transform: rotate(6deg);
      }
    }
    @keyframes slide {
      40% {
        transform: translateX(3px);
      }
      70% {
        transform: translateX(-1px);
      }
    }
    @keyframes shift {
      30% {
        transform: translateX(-2px);
      }
      70% {
        transform: translateX(2px);
      }
    }
    @keyframes plug {
      40% {
        transform: rotate(-12deg) translate(-1px, 1px);
      }
      70% {
        transform: rotate(4deg);
      }
    }
    @keyframes nod {
      35% {
        transform: translateY(2.5px);
      }
      65% {
        transform: translateY(-1px);
      }
    }
    @keyframes stretch {
      40% {
        transform: scaleX(1.18);
      }
      70% {
        transform: scaleX(0.94);
      }
    }
    @keyframes bob {
      40% {
        transform: translateY(-2.5px);
      }
      70% {
        transform: translateY(1px);
      }
    }
    @keyframes twinkle {
      30% {
        transform: scale(0.8) rotate(-12deg);
        opacity: 0.6;
      }
      65% {
        transform: scale(1.15) rotate(8deg);
        opacity: 1;
      }
    }
  }
</style>
