import React from 'react';
import { buildThemeVars, type KelpThemeConfig } from './theme';

export interface ThemeProviderProps extends React.HTMLAttributes<HTMLElement> {
  /** Styling config applied to this subtree via CSS custom properties. */
  theme: KelpThemeConfig;
  /** Element type to render as. Defaults to 'div'. */
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}

/**
 * Applies a `KelpThemeConfig` to its children by setting semantic CSS custom
 * properties on a wrapper element. Scoped (not global), so multiple themes
 * can coexist on one page and it works the same during SSR.
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  theme,
  as = 'div',
  children,
  style,
  ...rest
}) => {
  const vars = React.useMemo(() => buildThemeVars(theme), [theme]);

  return React.createElement(
    as,
    { ...rest, style: { ...vars, ...style } },
    children,
  );
};

ThemeProvider.displayName = 'ThemeProvider';
