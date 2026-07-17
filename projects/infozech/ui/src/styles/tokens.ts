/**
 * @infozech/ui — Design Tokens (TypeScript)
 * Source: Figma file 4Fh4reuBwTB73eoF9p5ZOP
 * Auto-generated — do not edit manually.
 */

/* ── Colour Palettes ─────────────────────────── */

export const IZ_COLOR_GREY = {
  25:  '#FCFCFD',
  50:  '#F9FAFB',
  100: '#F2F4F7',
  200: '#E4E7EC',
  300: '#D0D5DD',
  400: '#98A2B3',
  500: '#7B87A0',
  600: '#737E95',
  700: '#4C5D79',
  800: '#2A3C56',
  900: '#101828',
} as const;

export const IZ_COLOR_PRIMARY = {
  25:  '#F8FBFD',
  50:  '#F0F9FF',
  100: '#E0EEF7',
  200: '#AED0EC',
  300: '#7DAEE0',
  400: '#4C88D4',
  500: '#2C63B6',
  600: '#204385',
  700: '#1A326C',
  800: '#142454',
  900: '#0E173B',
} as const;

export const IZ_COLOR_TEAL = {
  25:  '#F4FFFD',
  50:  '#EDFFFB',
  100: '#D8FCF3',
  200: '#9FF8DD',
  300: '#66F4C1',
  400: '#2DF09E',
  500: '#0FD074',
  600: '#0B974C',
  700: '#097A37',
  800: '#075E25',
  900: '#054116',
} as const;

/** Figma "Secondary Brand Color" (styles Secondary/Brand 25–900) — same ramp as teal, Figma name. */
export const IZ_COLOR_SECONDARY = IZ_COLOR_TEAL;

export const IZ_COLOR_ERROR = {
  25:  '#FFFAFA',
  50:  '#FEF3F2',
  100: '#FEE4E2',
  200: '#FECDCA',
  300: '#FDA29B',
  400: '#F97066',
  500: '#F04438',
  600: '#D92D20',
  700: '#B42318',
  800: '#912018',
  900: '#7A271A',
} as const;

export const IZ_COLOR_WARNING = {
  25:  '#FFFCF5',
  50:  '#FFFAEB',
  100: '#FEF0C7',
  200: '#FEDF89',
  300: '#FEC84B',
  400: '#FDB022',
  500: '#F79009',
  600: '#DC6803',
  700: '#B54708',
  800: '#93370D',
  900: '#7A2E0E',
} as const;

export const IZ_COLOR_SUCCESS = {
  25:  '#F6FEF9',
  50:  '#ECFDF3',
  100: '#D1FADF',
  200: '#A6F4C5',
  300: '#6CE9A6',
  400: '#32D583',
  500: '#12B76A',
  600: '#039855',
  700: '#027A48',
  800: '#05603A',
  900: '#054F31',
} as const;

export const IZ_COLOR_BLUEGRAY = {
  25:  '#FCFCFD',
  50:  '#F8F9FC',
  100: '#EAECF5',
  200: '#D5D9EB',
  300: '#AFB5D9',
  400: '#717BBC',
  500: '#4E5BA6',
  600: '#3E4784',
  700: '#363F72',
  800: '#293056',
  900: '#101323',
} as const;

export const IZ_COLOR_PURPLE = {
  25:  '#FAFAFF',
  50:  '#F4F3FF',
  100: '#EBE9FE',
  200: '#D9D6FE',
  300: '#BDB4FE',
  400: '#9B8AFB',
  500: '#7A5AF8',
  600: '#6938EF',
  700: '#5925DC',
  800: '#4A1FB8',
  900: '#3E1C96',
} as const;

export const IZ_COLOR_BLUE = {
  25:  '#F5FAFF',
  50:  '#EFF8FF',
  100: '#D1E9FF',
  200: '#B2DDFF',
  300: '#84CAFF',
  400: '#53B1FD',
  500: '#2E90FA',
  600: '#1570EF',
  700: '#175CD3',
  800: '#1849A9',
  900: '#194185',
} as const;

export const IZ_COLOR_INDIGO = {
  25:  '#F5F8FF',
  50:  '#EEF4FF',
  100: '#E0EAFF',
  200: '#C7D7FE',
  300: '#A4BCFD',
  400: '#8098F9',
  500: '#6172F3',
  600: '#444CE7',
  700: '#3538CD',
  800: '#2D31A6',
  900: '#2D3282',
} as const;

export const IZ_COLOR_PINK = {
  25:  '#FEF6FB',
  50:  '#FDF2FA',
  100: '#FCE7F6',
  200: '#FCCEEE',
  300: '#FAA7E0',
  400: '#F670C7',
  500: '#EE46BC',
  600: '#DD2590',
  700: '#C11574',
  800: '#9E165F',
  900: '#851651',
} as const;

export const IZ_COLOR_ROSE = {
  25:  '#FFF5F6',
  50:  '#FFF1F3',
  100: '#FFE4E8',
  200: '#FECDD6',
  300: '#FEA3B4',
  400: '#FD6F8E',
  500: '#F63D68',
  600: '#E31B54',
  700: '#C01048',
  800: '#A11043',
  900: '#89123E',
} as const;

export const IZ_COLOR_ORANGE = {
  25:  '#FFFAF5',
  50:  '#FFF6ED',
  100: '#FFEAD5',
  200: '#FDDCAB',
  300: '#FEB273',
  400: '#FD853A',
  500: '#FB6514',
  600: '#EC4A0A',
  700: '#C4320A',
  800: '#9C2A10',
  900: '#7E2410',
} as const;

export const IZ_COLOR_INFO = {
  25:  '#F5FBFF',
  50:  '#F0F9FF',
  100: '#E0F2FE',
  200: '#B9E6FE',
  300: '#7CD4FD',
  400: '#36BFFA',
  500: '#0BA5EC',
  600: '#0086C9',
  700: '#026AA2',
  800: '#065986',
  900: '#0B4A6F',
} as const;

/* ── Spacing ────────────────────────────────── */

export const IZ_SPACING = {
  0:  '0',
  1:  '2px',
  2:  '4px',
  3:  '6px',
  4:  '8px',
  5:  '10px',
  6:  '12px',
  7:  '14px',
  8:  '16px',
  9:  '18px',
  10: '20px',
  12: '24px',
  16: '32px',
  20: '40px',
  24: '48px',
  32: '64px',
  40: '80px',
  48: '96px',
  64: '128px',
} as const;

/* ── Border Radius ──────────────────────────── */

export const IZ_RADIUS = {
  none: '0',
  xs:   '2px',
  sm:   '4px',
  md:   '8px',
  lg:   '12px',
  xl:   '16px',
  '2xl': '20px',
  '3xl': '24px',
  full: '9999px',
} as const;

/* ── Typography ─────────────────────────────── */

export const IZ_FONT_SIZE = {
  xs:   '12px',
  sm:   '14px',
  md:   '16px',
  lg:   '18px',
  xl:   '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  '5xl': '48px',
  '6xl': '60px',
  '7xl': '72px',
} as const;

export const IZ_FONT_WEIGHT = {
  regular:  400,
  medium:   500,
  semibold: 600,
  bold:     700,
} as const;

export const IZ_LINE_HEIGHT = {
  tight:   '1.25',
  snug:    '1.375',
  normal:  '1.5',
  relaxed: '1.625',
} as const;

/* ── Shadows ─────────────────────────────────── */

export const IZ_SHADOW = {
  xs:    '0 1px 2px 0 rgb(16 24 40 / 0.05)',
  sm:    '0 1px 3px 0 rgb(16 24 40 / 0.10), 0 1px 2px -1px rgb(16 24 40 / 0.10)',
  md:    '0 4px 6px -1px rgb(16 24 40 / 0.10), 0 2px 4px -2px rgb(16 24 40 / 0.10)',
  lg:    '0 10px 15px -3px rgb(16 24 40 / 0.10), 0 4px 6px -4px rgb(16 24 40 / 0.10)',
  xl:    '0 20px 25px -5px rgb(16 24 40 / 0.10), 0 8px 10px -6px rgb(16 24 40 / 0.10)',
  '2xl': '0 25px 50px -12px rgb(16 24 40 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(16 24 40 / 0.05)',
} as const;

/* ── Z-Index ─────────────────────────────────── */

export const IZ_Z_INDEX = {
  base:     0,
  raised:   10,
  dropdown: 100,
  sticky:   200,
  overlay:  300,
  modal:    400,
  toast:    500,
  tooltip:  600,
} as const;

/* ── Transition ──────────────────────────────── */

export const IZ_TRANSITION = {
  fast:   '100ms ease',
  normal: '200ms ease',
  slow:   '300ms ease',
} as const;

/* ── Semantic Tokens ─────────────────────────────
 * Role-based aliases that resolve through the CSS cascade, so values track the
 * active theme (light / `[data-theme="dark"]`). Values are `var(--…)` references
 * — read them at runtime via `getComputedStyle`, or use the names with `izToken`.
 * Kept in sync with the SEMANTIC TOKENS section of `tokens.css`.
 */
export const IZ_SEMANTIC = {
  brandPrimary:        'var(--iz-brand-primary)',
  brandPrimaryHover:   'var(--iz-brand-primary-hover)',
  brandPrimaryActive:  'var(--iz-brand-primary-active)',
  brandPrimarySubtle:  'var(--iz-brand-primary-subtle)',
  brandPrimaryBorder:  'var(--iz-brand-primary-border)',

  textPrimary:    'var(--iz-text-primary)',
  textSecondary:  'var(--iz-text-secondary)',
  textTertiary:   'var(--iz-text-tertiary)',
  textDisabled:   'var(--iz-text-disabled)',
  textInverse:    'var(--iz-text-inverse)',
  textOnBrand:    'var(--iz-text-on-brand)',
  textLink:       'var(--iz-text-link)',
  textLinkHover:  'var(--iz-text-link-hover)',

  bgPrimary:        'var(--iz-bg-primary)',
  bgSecondary:      'var(--iz-bg-secondary)',
  bgTertiary:       'var(--iz-bg-tertiary)',
  bgOverlay:        'var(--iz-bg-overlay)',
  bgOverlayLoading: 'var(--iz-bg-overlay-loading)',
  bgBrand:          'var(--iz-bg-brand)',
  bgBrandSubtle:    'var(--iz-bg-brand-subtle)',

  borderPrimary:   'var(--iz-border-primary)',
  borderSecondary: 'var(--iz-border-secondary)',
  borderStrong:    'var(--iz-border-strong)',
  borderBrand:     'var(--iz-border-brand)',
  borderError:     'var(--iz-border-error)',

  stateErrorBg:     'var(--iz-state-error-bg)',
  stateErrorBorder: 'var(--iz-state-error-border)',
  stateErrorText:   'var(--iz-state-error-text)',
  stateErrorIcon:   'var(--iz-state-error-icon)',
  stateWarningBg:     'var(--iz-state-warning-bg)',
  stateWarningBorder: 'var(--iz-state-warning-border)',
  stateWarningText:   'var(--iz-state-warning-text)',
  stateWarningIcon:   'var(--iz-state-warning-icon)',
  stateSuccessBg:     'var(--iz-state-success-bg)',
  stateSuccessBorder: 'var(--iz-state-success-border)',
  stateSuccessText:   'var(--iz-state-success-text)',
  stateSuccessIcon:   'var(--iz-state-success-icon)',
  stateInfoBg:     'var(--iz-state-info-bg)',
  stateInfoBorder: 'var(--iz-state-info-border)',
  stateInfoText:   'var(--iz-state-info-text)',
  stateInfoIcon:   'var(--iz-state-info-icon)',

  focusRingColor:  'var(--iz-focus-ring-color)',
  focusRingWidth:  'var(--iz-focus-ring-width)',
  focusRingOffset: 'var(--iz-focus-ring-offset)',

  scrollShadow: 'var(--iz-scroll-shadow)',
} as const;

/* ── Type helpers ────────────────────────────── */

export type IzColorShade = 25 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type IzColorRole  =
  | 'grey' | 'primary' | 'teal' | 'error' | 'warning' | 'success' | 'info'
  | 'bluegray' | 'blue' | 'indigo' | 'purple' | 'pink' | 'rose' | 'orange';
export type IzSpacingKey = keyof typeof IZ_SPACING;
export type IzRadiusKey  = keyof typeof IZ_RADIUS;
export type IzShadowKey  = keyof typeof IZ_SHADOW;
export type IzSemanticKey = keyof typeof IZ_SEMANTIC;

/** CSS variable reference helper: `izToken('--iz-color-primary-600')` → `var(--iz-color-primary-600)` */
export function izToken(token: string): string {
  return `var(${token})`;
}
