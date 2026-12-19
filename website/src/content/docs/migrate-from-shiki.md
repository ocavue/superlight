---
title: Migrate from Shiki
description: Replace Shiki with superlight, and see every difference between the two.
---

`superlight` uses the function names, the common options, and the HTML structure of [Shiki](https://shiki.style/). For most projects, the migration is a new import and two new names in the CSS. This page compares it with Shiki 4.

## Change the import

```sh
npm uninstall shiki
npm install superlight
```

```diff
-import { codeToHtml, createHighlighter } from 'shiki'
+import { codeToHtml, createHighlighter } from 'superlight'
```

The calls stay the same:

```ts
const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  themes: { light: 'github-light', dark: 'github-dark' },
})
```

Change the other import paths in the same way:

| Shiki                                   | superlight            |
| --------------------------------------- | --------------------- |
| `shiki`                                 | `superlight`          |
| `shiki/bundle/full`, `shiki/bundle/web` | `superlight`          |
| `shiki/core`                            | `superlight/core`     |
| `shiki/langs/*`, `@shikijs/langs/*`     | `superlight/langs/*`  |
| `shiki/themes/*`, `@shikijs/themes/*`   | `superlight/themes/*` |

## Update the CSS

The root class is `lz`, and the CSS variables start with `--lz-`:

```diff
 @media (prefers-color-scheme: dark) {
-  .shiki,
-  .shiki span {
-    color: var(--shiki-dark) !important;
-    background-color: var(--shiki-dark-bg) !important;
+  .lz,
+  .lz span {
+    color: var(--lz-dark) !important;
+    background-color: var(--lz-dark-bg) !important;
   }
 }
```

To keep your CSS as it is, give the highlighter the names of Shiki:

```ts
const highlighter = await createHighlighter({
  langs: ['typescript'],
  themes: ['github-light', 'github-dark'],
  rootClass: 'shiki',
  cssVariablePrefix: '--shiki-',
})
```

`codeToHtml` and `codeToHast` also take these two options for one call.

## Remove the regex engine // FIXME: useless section 

Lezer parsers are plain JavaScript. There is no engine to choose and no WebAssembly file to load:

```diff
-import { createHighlighterCore } from 'shiki/core'
-import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
-import nord from 'shiki/themes/nord'
-import typescript from 'shiki/langs/typescript'
+import { createHighlighterCore } from 'superlight/core'
+import nord from 'superlight/themes/nord'
+import typescript from 'superlight/langs/typescript'

 const highlighter = await createHighlighterCore({
   langs: [typescript],
   themes: [nord],
-  engine: createJavaScriptRegexEngine(),
 })
```

## Keep your transformers // FIXME: useless section 

The transformers of [`@shikijs/transformers`](https://shiki.style/packages/transformers) work without a change:

```ts
import { transformerNotationDiff } from '@shikijs/transformers'
import { codeToHtml } from 'superlight'

const html = await codeToHtml(code, {
  lang: 'typescript',
  theme: 'nord',
  transformers: [transformerNotationDiff()],
})
```

Your own transformers have the same hooks. See [Transformers](/docs/transformers/).

## Rename the types

| Shiki                     | superlight           |
| ------------------------- | -------------------- |
| `ShikiTransformer`        | `Transformer`        |
| `ShikiTransformerContext` | `TransformerContext` |
| `ShikiError`              | `HighlighterError`   |
| `LanguageRegistration`    | `Language`           |
| `ThemeRegistration`       | `Theme`              |

## Replace custom languages and themes

A language is a [Lezer](FIXME_ADD_LINK) parser, not a [TextMate](FIXME_ADD_LINK) grammar. A theme is a list of rules for Lezer tags, not a VS Code theme. If you load your own JSON files, look for a replacement in the [languages](/languages/) and the [themes](/themes/) first. To write your own, see [Languages and themes](/docs/languages-and-themes/#add-a-language).

## Compare the colors

The colors of some tokens are different, because Lezer grammars and TextMate grammars split code in different ways. If you have snapshot tests of the HTML, update them and review the changes.

## What is not available

### Languages and themes

- The languages `ahk2`, `angular-ts`, `desktop`, `fortran-fixed-form`, `glimmer-js`, `glimmer-ts`, `jsonc`, `jsonl`, `mipsasm`, `nextflow-groovy`, `objective-cpp`, `plsql`, `riscv`, `systemd`, `ts-tags`, `verilog`, and `vue-html`, with their aliases. // FIXME: let's just support jsonc and jsonl ourselves. Open two separate PR for jsonc/jsonl support. 
- The `ansi` language.
- The `aurora-x` theme.


For a similar language, use `langAlias`. For example, highlight `jsonc` as `json5`:

```ts
const highlighter = await createHighlighter({
  langs: ['json5'],
  themes: ['nord'],
  langAlias: { jsonc: 'json5' },
})
```

### Options

`decorations`, `colorReplacements`, `colorsRendering`, `mergeSameStyleTokens`, `mergeWhitespaces`, `tabindex`, `rootStyle`, `includeExplanation`, and `grammarState`.

With `structure: 'inline'`, the `line`, `code`, and `pre` hooks of a transformer do not run.

### Functions

- `createBundledHighlighter`, `createSingletonShorthands`, and `createCssVariablesTheme`.
- `codeToTokensWithThemes` and `getLastGrammarState`.
- `codeToTokensBase` as an import. Use the method of a highlighter.
- The highlighter methods `loadLanguageSync`, `loadThemeSync`, `getLanguage`, and `setTheme`.
