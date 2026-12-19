# superlight

[![NPM version](https://img.shields.io/npm/v/superlight)](https://www.npmjs.com/package/superlight)

A lightweight syntax highlighter powered by [Lezer](https://lezer.codemirror.net/) grammars.

## Install

```sh
npm install superlight
```

## Usage

```ts
import { codeToHtml } from 'superlight'

const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  theme: 'github-dark',
})
```

`codeToHtml` loads the language and the theme on the first call. To highlight without `await`, create a highlighter first:

```ts
import { createHighlighter } from 'superlight'

const highlighter = await createHighlighter({
  langs: ['typescript', 'css'],
  themes: ['github-light', 'github-dark'],
})

const html = highlighter.codeToHtml('const a = 1', {
  lang: 'typescript',
  themes: { light: 'github-light', dark: 'github-dark' },
})
```

With `themes`, every token gets the color of the `light` theme and a `--lz-dark` CSS variable. Add this CSS to follow the color scheme of the system:

```css
@media (prefers-color-scheme: dark) {
  .lz,
  .lz span {
    color: var(--lz-dark) !important;
    background-color: var(--lz-dark-bg) !important;
  }
}
```

### Small bundles

`superlight/core` has no bundled languages and themes. It is the [`lezer-highlighter`](https://www.npmjs.com/package/lezer-highlighter) package. Import the ones that you use:

```ts
import { createHighlighterCoreSync } from 'superlight/core'
import typescript from 'superlight/langs/typescript'
import nord from 'superlight/themes/nord'

const highlighter = createHighlighterCoreSync({ langs: [typescript], themes: [nord] })
```

### Lezer trees

A language is an object with a Lezer parser, so any Lezer parser works:

```ts
import { parser } from '@lezer-grammars/javascript'

await highlighter.loadLanguage({ name: 'my-js', parser })
```

When you already have a tree, pass it. The highlighter does not parse the code again:

```ts
highlighter.codeToHtml(code, { tree, theme: 'nord' })
```

### Transformers

A transformer changes the tokens or the HTML tree. The hooks are `preprocess`, `tokens`, `span`, `line`, `code`, `pre`, `root`, and `postprocess`. The transformers of [`@shikijs/transformers`](https://shiki.style/packages/transformers) work as they are:

```ts
import { transformerNotationDiff } from '@shikijs/transformers'

highlighter.codeToHtml(code, {
  lang: 'typescript',
  theme: 'nord',
  transformers: [transformerNotationDiff()],
})
```

## Migrate from Shiki

For most projects, change the import:

```diff
-import { codeToHtml, createHighlighter } from 'shiki'
+import { codeToHtml, createHighlighter } from 'superlight'
```

The HTML has the same structure. The root class is `lz`, not `shiki`, and the CSS variables start with `--lz-`, not `--shiki-`. Change these names in your CSS, or keep the names of Shiki:

```ts
const highlighter = await createHighlighter({
  langs: ['ts'],
  themes: ['github-light', 'github-dark'],
  rootClass: 'shiki',
  cssVariablePrefix: '--shiki-',
})
```

`codeToHtml` and `codeToHast` also take these two options for one call.

The colors of some tokens are different, because Lezer grammars and TextMate grammars split code in different ways.

These names are different:

| Shiki                                           | superlight                                                     |
| ----------------------------------------------- | -------------------------------------------------------------- |
| `shiki/core`, `shiki/langs/*`, `shiki/themes/*` | `superlight/core`, `superlight/langs/*`, `superlight/themes/*` |
| `ShikiTransformer`, `ShikiTransformerContext`   | `Transformer`, `TransformerContext`                            |
| `ShikiError`                                    | `HighlighterError`                                             |
| `LanguageRegistration`, `ThemeRegistration`     | `Language`, `Theme`                                            |
| `createHighlighterCore({ engine })`             | `createHighlighterCore()`, without `engine`                    |

These features of Shiki are not available:

- TextMate grammars and VS Code themes as JSON. A language is a Lezer parser. A theme is a [`lezer-themes`](https://www.npmjs.com/package/lezer-themes) theme.
- The options `decorations`, `colorReplacements`, `colorsRendering`, `mergeSameStyleTokens`, `mergeWhitespaces`, `tabindex`, `rootStyle`, `includeExplanation`, and `grammarState`.
- The `line`, `code`, and `pre` hooks of a transformer with `structure: 'inline'`.
- The functions `createBundledHighlighter`, `createSingletonShorthands`, `getLastGrammarState`, `codeToTokensWithThemes`, `loadLanguageSync`, `loadThemeSync`, and `getLanguage`.
- The `ansi` language and the `aurora-x` theme.
- These language names: `ahk2`, `angular-ts`, `desktop`, `fortran-fixed-form`, `glimmer-js`, `glimmer-ts`, `jsonc`, `jsonl`, `mips`, `nextflow-groovy`, `objective-cpp`, `plsql`, `riscv`, `systemd`, `ts-tags`, `verilog`, and `vue-html`.

## License

MIT.

## Acknowledgements

Thanks to [osdevisnot](https://github.com/osdevisnot) for transferring the `superlight` package name on npm.
