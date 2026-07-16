# @kelp/core

Design tokens for the Kelp design system: color palette, spacing, typography, radii, shadows, and a semantic alias layer for theming.

## Installation

```sh
pnpm add @kelp/core
```

## Usage

### As CSS custom properties

```ts
import '@kelp/core/css';
```

This sets every token as a `--kelp-*` custom property on `:root` — primitives (`--kelp-green-400`, `--kelp-space-4`, `--kelp-radius-lg`, ...) plus a semantic alias layer (`--kelp-color-primary`, `--kelp-radius-control`, `--kelp-font-family-base`, ...) that defaults to those primitives. `@kelp/react` imports this for you automatically via `@kelp/react/styles`, so you only need this import directly if you're consuming `@kelp/core` without `@kelp/react`.

### As JS values

```ts
import { colors, spacing, radii, fontFamily } from '@kelp/core';
```

Every primitive scale (`colors`, `spacing`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `radii`, `shadows`) is exported as a typed `const` object, for use outside CSS (e.g. inline styles, canvas, native).

## Semantic tokens

`src/semantic.ts` is the single source of truth mapping a role name (e.g. `primary`, `background`, `control` radius) to the primitive CSS variable it defaults to. This is what makes app-level theming possible without touching the primitive palette — see `@kelp/react`'s README for how to override these.
