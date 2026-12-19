---
title: Options
description: The options of the superlight functions and the methods of a highlighter.
---

<!-- FIXME: delete the whole page. users can just read API from DTS -->

## Code options

`codeToHtml` and `codeToHast` take these options. `codeToTokens` takes the options from `lang` to `cssVariablePrefix`.

| Option               | Default     | Description                                                                  |
| -------------------- | ----------- | ---------------------------------------------------------------------------- |
| `lang`               | `'text'`    | The name or an alias of the language                                         |
| `grammarContextCode` |             | Code before the input. The parser reads it, and the output leaves it out     |
| `tree`               |             | A Lezer tree of the code. The highlighter does not parse the code again      |
| `theme`              |             | A theme name, a theme object, or `'none'` for no colors                      |
| `themes`             |             | A map from a color name to a theme. See [Dark mode](/docs/dark-mode/)        |
| `defaultColor`       | `'light'`   | The key of `themes` that sets the inline color, `'light-dark()'`, or `false` |
| `cssVariablePrefix`  | `'--lz-'`   | The start of the CSS variable names                                          |
| `rootClass`          | `'lz'`      | The class of the `<pre>` element                                             |
| `structure`          | `'classic'` | `'inline'` leaves out `<pre>` and `<code>`, and puts `<br>` between lines    |
| `meta`               |             | Attributes of the `<pre>` element. Keys that start with `_` are left out     |
| `transformers`       |             | See [Transformers](/docs/transformers/)                                      |

Set `theme` or `themes`, not both.

### Highlight a part of a file

A short piece of code can be ambiguous without the code around it. Put the missing part in `grammarContextCode`:

```ts
const html = await codeToHtml('color: red', {
  lang: 'css',
  theme: 'nord',
  grammarContextCode: 'a {',
})
```

### Use a tree that you have

```ts
import { parser } from '@lezer-grammars/javascript'

const tree = parser.parse(code)
const html = highlighter.codeToHtml(code, { tree, theme: 'nord' })
```

## Highlighter options

`createHighlighter` takes these options:

| Option              | Default   | Description                                       |
| ------------------- | --------- | ------------------------------------------------- |
| `langs`             | Required  | Names of languages, or language objects           |
| `themes`            | Required  | Names of themes, or theme objects                 |
| `langAlias`         |           | More names for languages                          |
| `rootClass`         | `'lz'`    | The default of `rootClass` for every call         |
| `cssVariablePrefix` | `'--lz-'` | The default of `cssVariablePrefix` for every call |

`createHighlighterCore` and `createHighlighterCoreSync` from `superlight/core` take the same options. Their `langs` and `themes` are optional and hold objects, not names.

## Highlighter methods

| Method                            | Description                                           |
| --------------------------------- | ----------------------------------------------------- |
| `codeToHtml(code, options)`       | Returns an HTML string                                |
| `codeToHast(code, options)`       | Returns a HAST tree                                   |
| `codeToTokens(code, options)`     | Returns the tokens of each line and the base colors   |
| `codeToTokensBase(code, options)` | Returns the tokens of each line for one theme         |
| `loadLanguage(...langs)`          | Loads languages                                       |
| `loadTheme(...themes)`            | Loads themes                                          |
| `getTheme(name)`                  | Returns a loaded theme                                |
| `getLoadedLanguages()`            | Returns the names and aliases of the loaded languages |
| `getLoadedThemes()`               | Returns the names of the loaded themes                |
| `dispose()`                       | Releases the languages and themes                     |

The highlighter throws a `HighlighterError` for a language or a theme that is not loaded.
