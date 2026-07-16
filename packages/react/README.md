# @kelp/react

React component library for the Kelp design system.

## Installation

```sh
pnpm add @kelp/react @kelp/core
```

`react` and `react-dom` (`>=18`) are peer dependencies.

## Setup

Import the compiled stylesheet once, near your app's entry point:

```ts
import '@kelp/react/styles';
```

This includes every component's CSS plus `@kelp/core`'s token custom properties (colors, spacing, radii, typography, shadows), so no separate `@kelp/core` CSS import is needed.

## Usage

```tsx
import { Button } from '@kelp/react';

<Button variant="filled" color="primary">Save</Button>
```

## Custom theming

Components read a small set of semantic CSS custom properties (`--kelp-color-primary`, `--kelp-radius-control`, ...) instead of raw palette values, so restyling an app means overriding a handful of role-based tokens — not every color in the scale. There are two ways to do that, and they can be mixed.

### Option 1 — `ThemeProvider` (recommended for JS apps)

```tsx
import { ThemeProvider, Button } from '@kelp/react';

function App() {
  return (
    <ThemeProvider
      theme={{
        primaryColor: '#ff6600',
        radius: '2px',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <Button color="primary">Themed button</Button>
    </ThemeProvider>
  );
}
```

`ThemeProvider` renders a scoped wrapper element (a `<div>` by default — pass `as="span"` etc. to change the tag) and sets CSS custom properties on it, so it can be nested: different sections of the same page can carry different themes.

Given just a base color (`primaryColor`, `secondaryColor`, or `dangerColor`), Kelp automatically derives:

- a **hover** shade (~8% darker)
- an **active** shade (~16% darker)
- a light **tint** / **tint-strong** background (mixed toward `background`), used by outline/ghost button states
- an accessible **on-color** (e.g. `--kelp-color-on-primary`) picked for contrast against the base

Any derived value can be pinned explicitly instead:

```tsx
<ThemeProvider
  theme={{
    primaryColor: '#ff6600',
    primaryHoverColor: '#e65c00',
    primaryActiveColor: '#cc5200',
  }}
>
```

Fields left unset simply inherit Kelp's default (set on `:root` by `@kelp/core`'s token CSS) — you only need to specify what you're actually changing.

#### `KelpThemeConfig` reference

| Field(s) | Affects |
|---|---|
| `primaryColor`, `primaryHoverColor`, `primaryActiveColor` | `--kelp-color-primary`, `-primary-hover`, `-primary-active` (+ derived tint/on-color) |
| `secondaryColor`, `secondaryHoverColor`, `secondaryActiveColor` | `--kelp-color-secondary*` |
| `dangerColor`, `dangerHoverColor`, `dangerActiveColor` | `--kelp-color-danger*` |
| `background` | `--kelp-color-background`, and the mix target for tint/tint-strong derivation |
| `backgroundSecondary` | `--kelp-color-background-secondary` |
| `radius` | `--kelp-radius-control` (e.g. button/input corner radius) |
| `fontFamily` | `--kelp-font-family-base` |

### Option 2 — CSS custom properties (no JS required)

Theming ultimately resolves to CSS custom properties, so you can skip `ThemeProvider` and set them directly in your own stylesheet — useful for non-React consumers of `@kelp/core`, or app-wide theming applied once at `:root`:

```css
:root {
  --kelp-color-primary: #ff6600;
  --kelp-color-primary-hover: #e65c00;
  --kelp-color-primary-active: #cc5200;
  --kelp-radius-control: 2px;
  --kelp-font-family-base: 'Inter', sans-serif;
}
```

This is the same mechanism `ThemeProvider` uses under the hood — it just doesn't auto-derive hover/active/tint shades for you, so you're responsible for supplying values that look right together.

For the full set of semantic tokens and what each defaults to, see `@kelp/core`'s `src/semantic.ts` or the generated `@kelp/core/css` output.

## Icon customization

Not yet supported as a global override. Components accept icons per-instance via props like `leftIcon` / `rightIcon` (any `ReactNode`), which already covers most cases. A registry-based override for components with default internal icons (e.g. a future `Select`'s chevron) is planned for when that need arises.
