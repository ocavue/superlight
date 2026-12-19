---
title: Parse code
description: Use a Lezer grammar to turn code into a syntax tree.
---

Each language is an npm package that exports a [Lezer](https://lezer.codemirror.net/) [`parser`](https://lezer.codemirror.net/docs/ref/#lr.LRParser). Use it when you need the syntax tree and not the colors.

## Install a grammar

The examples use [`@lezer-grammars/javascript`](https://www.npmjs.com/package/@lezer-grammars/javascript). For another language, replace `javascript` with its id from the [language list](/languages/).

```sh
npm install @lezer-grammars/javascript
```

To get every language from one package, install [`lezer-grammars`](https://www.npmjs.com/package/lezer-grammars) and import from a subpath, such as `lezer-grammars/javascript`.

## Parse

```ts
import { parser } from '@lezer-grammars/javascript'

const tree = parser.parse('const port = 3306')
console.log(tree.toString())
```

[`parser.parse`](https://lezer.codemirror.net/docs/ref/#common.Parser.parse) returns a [`Tree`](https://lezer.codemirror.net/docs/ref/#common.Tree). Broken code gets error nodes instead of an exception. To see the tree of your own code, open the [playground](/playground/).

## Read the tree

`tree.iterate` visits every node:

```ts
const source = 'const port = 3306'

parser.parse(source).iterate({
  enter(node) {
    console.log(node.name, source.slice(node.from, node.to))
  },
})
```

## Highlight the tree

[`highlightTree`](https://lezer.codemirror.net/docs/ref/#highlight.highlightTree) from [`@lezer/highlight`](https://lezer.codemirror.net/docs/ref/#highlight) calls you once for each highlighted range:

```sh
npm install @lezer-grammars/javascript @lezer/highlight
```

```ts
import { classHighlighter, highlightTree } from '@lezer/highlight'
import { parser } from '@lezer-grammars/javascript'

const source = 'const port = 3306'

highlightTree(parser.parse(source), classHighlighter, (from, to, classes) => {
  console.log(source.slice(from, to), classes)
})
```

To get HTML with the colors of a theme, use [`superlight`](/docs/quick-start/).
