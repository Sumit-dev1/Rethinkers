import type { Config } from 'tailwindcss';

// Colour channels live in src/index.css (:root) so Tailwind classes, SVG styles
// and plain CSS all read from one source of truth. Values come from the Figma
// "Style Guide" frame (Handoff v3). Legacy names (paper, ink, gold…) are aliased
// to the new palette so pages without a Figma design inherit the light theme.
const channel = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Figma tokens ──────────────────────────────────────────────
        canvas: channel('canvas'), // bg/canvas
        subtle: channel('subtle'), // bg/subtle
        inverse: channel('inverse'), // bg/inverse (navy)
        heading: channel('fg'), // text/primary
        body: channel('fg-soft'), // text/secondary
        muted: channel('fg-mute'), // text/muted
        brand: {
          DEFAULT: channel('brand'), // bg/brand, text/brand, border/strong
          hover: channel('brand-hover'),
          subtle: channel('brand-subtle'),
          border: channel('brand-border'), // border/brand
          'on-muted': channel('brand-border'), // text/on-inverse-muted
        },
        saffron: {
          DEFAULT: channel('saffron'),
          subtle: channel('saffron-subtle'),
          text: channel('saffron-text'),
        },
        mint: {
          DEFAULT: channel('mint'),
          subtle: channel('mint-subtle'),
          text: channel('mint-text'),
        },

        // ── Legacy names, aliased to the palette above ────────────────
        paper: channel('paper'),
        sand: channel('sand'),
        card: channel('card'),
        line: {
          DEFAULT: channel('line'), // border/default
          strong: channel('line-strong'),
        },
        ink: {
          DEFAULT: channel('ink'),
          raised: channel('ink-raised'),
          hover: channel('ink-hover'),
          line: channel('ink-line'),
        },
        fg: {
          DEFAULT: channel('fg'),
          soft: channel('fg-soft'),
          mute: channel('fg-mute'),
        },
        onink: {
          DEFAULT: channel('onink'),
          soft: channel('onink-soft'),
          mute: channel('onink-mute'),
        },
        accent: channel('accent'),
        gold: {
          DEFAULT: channel('gold'),
          hover: channel('gold-hover'),
        },
        danger: channel('danger'),
        ok: channel('ok'),
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        // Fraunces is kept only for italic accent words (Accent/Display Italic).
        accent: ['"Fraunces"', 'Georgia', 'serif'],
        // Legacy: old pages used font-serif for headings; now set in the sans.
        serif: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', 'Georgia', 'serif'],
      },
      fontSize: {
        // Figma text styles: [size, { lineHeight, letterSpacing, fontWeight }]
        display: ['64px', { lineHeight: '72px', letterSpacing: '-0.025em', fontWeight: '800' }],
        h1: ['56px', { lineHeight: '64px', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['44px', { lineHeight: '52px', letterSpacing: '-0.015em', fontWeight: '700' }],
        h3: ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: '600' }],
        h4: ['20px', { lineHeight: '28px', letterSpacing: '-0.005em', fontWeight: '600' }],
        metric: ['48px', { lineHeight: '52px', letterSpacing: '-0.02em', fontWeight: '800' }],
        'body-lg': ['18px', { lineHeight: '30px' }],
        body: ['16px', { lineHeight: '26px' }],
        'body-sm': ['14px', { lineHeight: '22px' }],
        'label-btn': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'label-sm': ['14px', { lineHeight: '20px', fontWeight: '600' }],
        eyebrow: ['12px', { lineHeight: '16px', letterSpacing: '0.08em', fontWeight: '700' }],
        // Mobile/* text styles (390px frame)
        'm-display': ['40px', { lineHeight: '46px', letterSpacing: '-0.02em', fontWeight: '800' }],
        'm-h2': ['30px', { lineHeight: '38px', letterSpacing: '-0.015em', fontWeight: '700' }],
        'm-h3': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'm-metric': ['36px', { lineHeight: '40px', letterSpacing: '-0.02em', fontWeight: '800' }],
        'm-body-lg': ['17px', { lineHeight: '28px' }],
      },
      spacing: {
        // Figma space/* steps 4–80 already exist in Tailwind's scale; 120 does not.
        30: '120px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
        pill: '999px',
        // Legacy names, same values
        tag: '6px',
        ctl: '10px',
        panel: '16px',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(14 23 38 / 0.06), 0 12px 32px -8px rgb(14 26 79 / 0.08)',
        raised: '0 2px 4px 0 rgb(14 23 38 / 0.06), 0 24px 48px -12px rgb(43 59 232 / 0.16)',
        // Legacy names
        soft: '0 1px 2px 0 rgb(14 23 38 / 0.06), 0 12px 32px -8px rgb(14 26 79 / 0.08)',
        lift: '0 2px 4px 0 rgb(14 23 38 / 0.06), 0 24px 48px -12px rgb(43 59 232 / 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
