/**
 * Semantic alias tokens — map role-based names to primitive CSS custom
 * properties. Consumers can override any of these (e.g. `--kelp-color-primary`)
 * without touching the underlying palette scale.
 */
export const semanticColors = {
  primary: '--kelp-green-400',
  primaryHover: '--kelp-green-500',
  primaryActive: '--kelp-green-600',
  primaryTint: '--kelp-neutral-100',
  primaryTintStrong: '--kelp-neutral-200',
  onPrimary: '--kelp-neutral-50',

  secondary: '--kelp-blue-400',
  secondaryHover: '--kelp-blue-500',
  secondaryActive: '--kelp-blue-600',
  secondaryTint: '--kelp-blue-50',
  secondaryTintStrong: '--kelp-blue-100',
  onSecondary: '--kelp-neutral-50',

  danger: '--kelp-red-400',
  dangerHover: '--kelp-red-500',
  dangerActive: '--kelp-red-600',
  dangerTint: '--kelp-red-50',
  dangerTintStrong: '--kelp-red-100',
  onDanger: '--kelp-neutral-50',

  background: '--kelp-neutral-50',
  backgroundSecondary: '--kelp-neutral-100',
} as const;

export const semanticRadii = {
  control: '--kelp-radius-lg',
} as const;

export const semanticFonts = {
  base: '--kelp-font-family-sans',
} as const;

export type SemanticColors = typeof semanticColors;
export type SemanticRadii = typeof semanticRadii;
export type SemanticFonts = typeof semanticFonts;
