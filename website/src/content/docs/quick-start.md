---
title: Quick start
description: Install superlight and highlight code as HTML.
---

`superlight` turns code into highlighted HTML. It reads the code with [Lezer](https://lezer.codemirror.net/) grammars, and it includes the [languages](/languages/) and [themes](/themes/) of this website.

To highlight code in an editor, go to [CodeMirror](/docs/codemirror/) or [ProseMirror](/docs/prosemirror/). To get only a syntax tree, go to [Parse code](/docs/parse-code/).

## Install

```sh
npm install superlight
```

## Highlight code

```ts
import { codeToHtml } from 'superlight'

const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  theme: 'github-dark',
})
```

The result is a `<pre>` element with inline colors, so it needs no CSS:

```html
<pre class="lz github-dark" style="background-color:#24292e;color:#e1e4e8" tabindex="0">
  <code><span class="line">…</span></code>
</pre>
```

`codeToHtml` loads the language and the theme on the first call. Later calls use them again.

## Highlight without `await`

Create a highlighter and load the languages and themes first. After that, its methods are synchronous:

```ts
import { createHighlighter } from 'superlight'

const highlighter = await createHighlighter({
  langs: ['typescript', 'css'],
  themes: ['github-light', 'github-dark'],
})

const html = highlighter.codeToHtml('const a = 1', {
  lang: 'typescript',
  theme: 'github-dark',
})
```

Create one highlighter and share it. Each highlighter keeps its own languages and themes in memory.

## Other outputs

Use `codeToHast` to get a [HAST](https://github.com/syntax-tree/hast) tree, for example in a rehype plugin. Use `codeToTokens` to get the tokens of each line and render them yourself:

```ts
import { codeToTokens } from 'superlight'

const { tokens, fg, bg } = await codeToTokens('const a = 1', {
  lang: 'typescript',
  theme: 'nord',
})

for (const line of tokens) {
  for (const token of line) {
    console.log(token.content, token.color)
  }
}
```

## Next steps

- [Support light and dark mode](/docs/dark-mode/)
- [Load fewer languages and themes](/docs/languages-and-themes/#small-bundles)
- [Migrate from Shiki](/docs/migrate-from-shiki/)
