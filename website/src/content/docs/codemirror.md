---
title: CodeMirror
description: Use the grammars and themes in a CodeMirror 6 editor.
---

## Add a language

```sh
npm install @lezer-grammars/javascript @codemirror/language
```

Wrap the parser in an [`LRLanguage`](https://codemirror.net/docs/ref/#language.LRLanguage) from [`@codemirror/language`](https://www.npmjs.com/package/@codemirror/language):

```ts
import { LanguageSupport, LRLanguage } from '@codemirror/language'
import { parser } from '@lezer-grammars/javascript'

const javascript = new LanguageSupport(LRLanguage.define({ parser }))
```

Then add it to the extensions of the editor:

```ts
import { basicSetup, EditorView } from 'codemirror'

const view = new EditorView({
  doc: 'const port = 3306',
  extensions: [basicSetup, javascript],
  parent: document.body,
})
```

For another language, replace `javascript` with its id from the [language list](/languages/).

## Add a theme

[`lezer-themes`](https://www.npmjs.com/package/lezer-themes) has the [themes](/themes/) of this website. The rules of a theme work as a CodeMirror [`HighlightStyle`](https://codemirror.net/docs/ref/#language.HighlightStyle):

```sh
npm install lezer-themes @lezer/highlight
```

```ts
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { EditorView } from '@codemirror/view'
import { theme } from 'lezer-themes/github-dark'

const githubDark = [
  syntaxHighlighting(HighlightStyle.define(theme.rules)),
  EditorView.theme(
    { '&': { color: theme.fg, backgroundColor: theme.bg } },
    { dark: theme.type === 'dark' },
  ),
]
```

Add `githubDark` to the extensions of the editor, next to the language.
