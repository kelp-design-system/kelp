import { colors } from '@kelp/core';
import { deriveShade, mixWithBackground, contrastText } from './colorMath';

/**
 * Styling config for a Kelp-themed subtree. Any field left unset falls back
 * to the design system's default (set on `:root` by `@kelp/core`'s tokens.css)
 * via normal CSS custom property inheritance.
 */
export interface KelpThemeConfig {
  primaryColor?: string;
  primaryHoverColor?: string;
  primaryActiveColor?: string;
  secondaryColor?: string;
  secondaryHoverColor?: string;
  secondaryActiveColor?: string;
  dangerColor?: string;
  dangerHoverColor?: string;
  dangerActiveColor?: string;
  background?: string;
  backgroundSecondary?: string;
  radius?: string;
  fontFamily?: string;
}

type ColorRole = 'primary' | 'secondary' | 'danger';

/** Default lightness shift (percentage points) applied to derive hover/active shades. */
const HOVER_LIGHTNESS_DELTA = -8;
const ACTIVE_LIGHTNESS_DELTA = -16;

/** Default mix ratio (weight given to the background) for the two tint steps. */
const TINT_RATIO = 0.88;
const TINT_STRONG_RATIO = 0.72;

function applyColorRole(
  vars: Record<string, string>,
  role: ColorRole,
  base: string | undefined,
  hoverOverride: string | undefined,
  activeOverride: string | undefined,
  background: string,
): void {
  if (!base) return;

  const hover = hoverOverride ?? deriveShade(base, HOVER_LIGHTNESS_DELTA);
  const active = activeOverride ?? deriveShade(base, ACTIVE_LIGHTNESS_DELTA);

  vars[`--kelp-color-${role}`] = base;
  vars[`--kelp-color-${role}-hover`] = hover;
  vars[`--kelp-color-${role}-active`] = active;
  vars[`--kelp-color-${role}-tint`] = mixWithBackground(base, background, TINT_RATIO);
  vars[`--kelp-color-${role}-tint-strong`] = mixWithBackground(base, background, TINT_STRONG_RATIO);
  vars[`--kelp-color-on-${role}`] = contrastText(base);
}

/**
 * Computes the semantic CSS custom properties for a theme config. Only emits
 * variables for values actually supplied — anything unset is omitted so it
 * inherits the library default instead of being forced to a fallback.
 */
export function buildThemeVars(config: KelpThemeConfig): Record<string, string> {
  const vars: Record<string, string> = {};
  const background = config.background ?? colors.neutral[50];

  applyColorRole(
    vars,
    'primary',
    config.primaryColor,
    config.primaryHoverColor,
    config.primaryActiveColor,
    background,
  );
  applyColorRole(
    vars,
    'secondary',
    config.secondaryColor,
    config.secondaryHoverColor,
    config.secondaryActiveColor,
    background,
  );
  applyColorRole(
    vars,
    'danger',
    config.dangerColor,
    config.dangerHoverColor,
    config.dangerActiveColor,
    background,
  );

  if (config.background) vars['--kelp-color-background'] = config.background;
  if (config.backgroundSecondary) vars['--kelp-color-background-secondary'] = config.backgroundSecondary;
  if (config.radius) vars['--kelp-radius-control'] = config.radius;
  if (config.fontFamily) vars['--kelp-font-family-base'] = config.fontFamily;

  return vars;
}
