# lezer-highlighter

[![NPM version](https://img.shields.io/npm/v/lezer-highlighter)](https://www.npmjs.com/package/lezer-highlighter)

A syntax highlighter for any [Lezer](https://lezer.codemirror.net/) parser and theme. It has no bundled languages and themes.

## Install

```sh
npm install lezer-highlighter
```

## Usage

A language is a name and a Lezer parser. A theme is a list of rules for [highlighting tags](https://lezer.codemirror.net/docs/ref/#highlight.tags).

```ts
import { parser } from '@lezer-grammars/javascript'
import { createHighlighterCoreSync, tags as t } from 'lezer-highlighter'

const highlighter = createHighlighterCoreSync({
  langs: [{ name: 'javascript', parser }],
  themes: [
    {
      name: 'my-theme',
      type: 'dark',
      fg: '#d4d4d4',
      bg: '#1e1e1e',
      rules: [
        { tag: t.keyword, color: '#569cd6' },
        { tag: t.comment, color: '#6a9955', fontStyle: 'italic' },
      ],
    },
  ],
})

const html = highlighter.codeToHtml('const a = 1', { lang: 'javascript', theme: 'my-theme' })
```

For bundled languages and themes, use [`superlight`](https://www.npmjs.com/package/superlight).

## License

MIT. See [NOTICE](./NOTICE) for third-party licenses.
