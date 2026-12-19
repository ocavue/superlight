---
title: Dark mode
description: Highlight code once for a light theme and a dark theme.
---

Pass `themes` instead of `theme` to render one HTML string for several themes. Your CSS selects the theme, so the page does not highlight the code again.

```ts
import { codeToHtml } from 'superlight'

const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  themes: { light: 'github-light', dark: 'github-dark' },
})
```

Every token gets the color of the `light` theme, and a CSS variable with the color of the `dark` theme:

```html
<span style="color:#d73a49;--lz-dark:#f97583">const</span>
```

## Follow the system

```css
@media (prefers-color-scheme: dark) {
  .lz,
  .lz span {
    color: var(--lz-dark) !important;
    background-color: var(--lz-dark-bg) !important;
  }
}
```

## Follow a class

If your website has a theme button, use its class or attribute:

```css
html.dark .lz,
html.dark .lz span {
  color: var(--lz-dark) !important;
  background-color: var(--lz-dark-bg) !important;
}
```

## Use `light-dark()`

With `defaultColor: 'light-dark()'`, the colors use the CSS function [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/color_value/light-dark):

```ts
const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  themes: { light: 'github-light', dark: 'github-dark' },
  defaultColor: 'light-dark()',
})
```

The browser then follows the `color-scheme` of the page:

```css
:root {
  color-scheme: light dark;
}
```

## Use only CSS variables

With `defaultColor: false`, the HTML sets no color. Your CSS sets all of them:

```css
.lz,
.lz span {
  color: var(--lz-light);
  background-color: var(--lz-light-bg);
}

html.dark .lz,
html.dark .lz span {
  color: var(--lz-dark);
  background-color: var(--lz-dark-bg);
}
```

## Use more than two themes

The keys of `themes` are names that you choose. Each key becomes a CSS variable. `defaultColor` is the key that sets the inline color:

```ts
const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  themes: { light: 'github-light', dark: 'github-dark', dim: 'github-dark-dimmed' },
  defaultColor: 'dark',
})
```

Here the CSS variables are `--lz-light` and `--lz-dim`. To change the `--lz-` part, set `cssVariablePrefix`.

## Italic and bold text

Some themes also use italic, bold, or underlined text. With `themes`, these styles are CSS variables for every theme, the default theme included. Add CSS to apply them:

```css
.lz span {
  font-style: var(--lz-light-font-style);
  font-weight: var(--lz-light-font-weight);
  text-decoration: var(--lz-light-text-decoration);
}

html.dark .lz span {
  font-style: var(--lz-dark-font-style);
  font-weight: var(--lz-dark-font-weight);
  text-decoration: var(--lz-dark-text-decoration);
}
```
