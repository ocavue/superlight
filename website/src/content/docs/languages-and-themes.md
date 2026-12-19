---
title: Languages and themes
description: Load bundled languages and themes, add your own, and keep the bundle small.
---

`superlight` includes every language on the [languages page](/languages/) and every theme on the [themes page](/themes/). Each one is a separate file that loads when you use its name.

## Load by name

```ts
import { createHighlighter } from 'superlight'

const highlighter = await createHighlighter({
  langs: ['typescript'],
  themes: ['nord'],
})

await highlighter.loadLanguage('rust')
await highlighter.loadTheme('dracula')
```

Many languages have aliases, such as `ts` for `typescript`. To add an alias, set `langAlias`:

```ts
const highlighter = await createHighlighter({
  langs: ['javascript'],
  themes: ['nord'],
  langAlias: { 'my-lang': 'javascript' },
})
```

For code without a language, use `text`. It needs no loading.

## List all names

```ts
import { bundledLanguagesInfo, bundledThemesInfo } from 'superlight'

for (const { id, name, aliases } of bundledLanguagesInfo) {
  console.log(id, name, aliases)
}

for (const { id, displayName, type } of bundledThemesInfo) {
  console.log(id, displayName, type)
}
```

## Small bundles

`superlight/core` has no bundled languages and themes. Import only the ones that you use:

```ts
import { createHighlighterCoreSync } from 'superlight/core'
import typescript from 'superlight/langs/typescript'
import nord from 'superlight/themes/nord'

const highlighter = createHighlighterCoreSync({
  langs: [typescript],
  themes: [nord],
})
```

`createHighlighterCore` is the asynchronous version. It also takes dynamic imports:

```ts
import { createHighlighterCore } from 'superlight/core'

const highlighter = await createHighlighterCore({
  langs: [import('superlight/langs/typescript')],
  themes: [import('superlight/themes/nord')],
})
```

## Code inside Markdown

Fenced code in Markdown gets the colors of its own language when that language is loaded:

```ts
const highlighter = await createHighlighter({
  langs: ['markdown', 'typescript', 'css'],
  themes: ['nord'],
})
```

The shorthand functions, such as `codeToHtml` from `superlight`, find the languages of the fenced code and load them for you.

## Add a language

A language is an object with a name and a [Lezer parser](/docs/parse-code/). Any Lezer parser works:

```ts
import { parser } from '@lezer-grammars/javascript'

await highlighter.loadLanguage({
  name: 'my-js',
  aliases: ['mjs'], // MJS is already used for ESM JS so do not use it here FIXME 
  parser,
})
```

## Add a theme

A theme has two base colors and a list of rules. A rule gives a style to one or more [highlighting tags](https://lezer.codemirror.net/docs/ref/#highlight.tags):

```ts
import { codeToHtml, tags as t, type Theme } from 'superlight'

const theme: Theme = {
  name: 'my-theme',
  type: 'dark',
  fg: '#d4d4d4',
  bg: '#1e1e1e',
  rules: [
    { tag: t.keyword, color: '#569cd6' },
    { tag: [t.string, t.regexp], color: '#ce9178' },
    { tag: t.comment, color: '#6a9955', fontStyle: 'italic' },
  ],
}

const html = await codeToHtml('const a = 1', { lang: 'typescript', theme })
```

A later rule wins over an earlier rule for the same tag. To see the tags of a piece of code, open it in the [playground](/playground/).
