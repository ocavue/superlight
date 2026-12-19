---
title: Transformers
description: Change the code, the tokens, or the HTML of a code block.
---

A transformer is an object with hooks. The highlighter calls the hooks while it renders, and each hook can change the result.

## Use a transformer

The transformers of [`@shikijs/transformers`](https://shiki.style/packages/transformers) work with `superlight`:

```sh
npm install @shikijs/transformers
```

```ts
import { transformerNotationDiff } from '@shikijs/transformers'
import { codeToHtml } from 'superlight'

const html = await codeToHtml(code, {
  lang: 'typescript',
  theme: 'nord',
  transformers: [transformerNotationDiff()],
})
```

Most transformers only add classes. Add the CSS for these classes to your page.

## Write a transformer

This transformer adds a line number to each line and a class to the `<pre>` element:

```ts
import { codeToHtml, type Transformer } from 'superlight'

const lineNumbers: Transformer = {
  name: 'line-numbers',
  line(element, line) {
    element.properties['data-line'] = line
  },
  pre(element) {
    this.addClassToHast(element, 'has-line-numbers')
  },
}

const html = await codeToHtml('const a = 1', {
  lang: 'typescript',
  theme: 'nord',
  transformers: [lineNumbers],
})
```

A hook changes its argument, or returns a new value that replaces it.

## Hooks

The hooks run in this order:

| Hook          | Input                     | Use it to                             |
| ------------- | ------------------------- | ------------------------------------- |
| `preprocess`  | The code                  | Change the code before it is parsed   |
| `tokens`      | The tokens of each line   | Split, merge, or change tokens        |
| `span`        | The element of one token  | Add attributes to a token             |
| `line`        | The element of one line   | Add a class or an attribute to a line |
| `code`        | The `<code>` element      | Change the content of the block       |
| `pre`         | The `<pre>` element       | Change the root element               |
| `root`        | The root of the HTML tree | Wrap the block in another element     |
| `postprocess` | The HTML string           | Change the final string               |

`postprocess` runs in `codeToHtml` only. The `line`, `code`, and `pre` hooks do not run with `structure: 'inline'`.

Inside a hook, `this` gives access to the call, such as `this.source`, `this.options`, and `this.tokens`. Use `this.meta` to share data between the hooks of one call.

## Order

Transformers run in the order of the array. Set `enforce: 'pre'` to run a transformer before the others, or `enforce: 'post'` to run it after them.
