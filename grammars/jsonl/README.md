# @lezer-grammars/jsonl

[![NPM version](https://img.shields.io/npm/v/@lezer-grammars/jsonl)](https://www.npmjs.com/package/@lezer-grammars/jsonl)

A [JSON Lines](https://jsonlines.org/) grammar for [Lezer](https://lezer.codemirror.net/).

## Install

```sh
npm install @lezer-grammars/jsonl
```

## Usage

```ts
import { parser } from '@lezer-grammars/jsonl'

const tree = parser.parse('{"port": 3306}\n{"port": 3307}')
```

With [CodeMirror 6](https://codemirror.net/):

```ts
import { LanguageSupport, LRLanguage } from '@codemirror/language'
import { parser } from '@lezer-grammars/jsonl'

const jsonl = new LanguageSupport(LRLanguage.define({ parser }))
```

With [ProseMirror](https://prosemirror.net/) + [prosemirror-highlight](https://github.com/ocavue/prosemirror-highlight):

```ts
import { classHighlighter } from '@lezer/highlight'
import { createHighlightPlugin } from 'prosemirror-highlight'
import { createParser } from 'prosemirror-highlight/lezer'

import { parser as jsonl } from '@lezer-grammars/jsonl'

const parsers = new Map([
  ['jsonl', jsonl],
  // ... more languages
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

## Credits

A re-export of [`@lezer-grammars/json5`](https://www.npmjs.com/package/@lezer-grammars/json5).

## License

MIT
