---
title: ProseMirror
description: Highlight the code blocks of a ProseMirror editor.
---

[`prosemirror-highlight`](https://github.com/ocavue/prosemirror-highlight) turns the tree of every code block in a [ProseMirror](https://prosemirror.net/) editor into decorations.

## Install

```sh
npm install @lezer-grammars/javascript @lezer-grammars/css prosemirror-highlight @lezer/highlight
```

## Create the plugin

Map the language of a code block to a parser:

```ts
import { classHighlighter } from '@lezer/highlight'
import { createHighlightPlugin } from 'prosemirror-highlight'
import { createParser } from 'prosemirror-highlight/lezer'

import { parser as css } from '@lezer-grammars/css'
import { parser as javascript } from '@lezer-grammars/javascript'

const parsers = new Map([
  ['css', css],
  ['javascript', javascript],
])

const highlightPlugin = createHighlightPlugin({
  parser: createParser({
    highlighter: classHighlighter,
    parse: ({ content, language }) => {
      const parser = language ? parsers.get(language) : null
      return parser?.parse(content)
    },
  }),
})
```

Add `highlightPlugin` to the `plugins` of your editor state. The plugin reads the language from the `language` attribute of the code block node.

## Add colors

[`classHighlighter`](https://lezer.codemirror.net/docs/ref/#highlight.classHighlighter) gives each token a class that starts with `tok-`. Set the colors in your CSS:

```css
.tok-keyword {
  color: #d73a49;
}

.tok-string {
  color: #032f62;
}

.tok-comment {
  color: #6a737d;
}
```
