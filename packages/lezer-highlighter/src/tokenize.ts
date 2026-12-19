import type { Tree } from '@lezer/common'
import { highlightCode, tagHighlighter, type Highlighter } from '@lezer/highlight'
import { DefaultMap } from '@ocavue/utils'

import type { Theme, ThemeRule, TokenStyle } from './types.ts'
import { FontStyle } from './utils.ts'

function getFontStyle(rule: ThemeRule): number {
  return (
    (rule.fontStyle ? FontStyle.Italic : 0) |
    (rule.fontWeight ? FontStyle.Bold : 0) |
    (rule.textDecoration === 'underline' ? FontStyle.Underline : 0) |
    (rule.textDecoration === 'line-through' ? FontStyle.Strikethrough : 0)
  )
}

export interface StyleLookup {
  /**
   * One highlighter for each theme. The class `2-5` is rule 5 of theme 2.
   */
  highlighters: readonly Highlighter[]
  /**
   * Returns the style in each theme for the classes of a token.
   */
  getStyles: (classes: string) => readonly TokenStyle[]
}

export function createStyleLookup(themes: readonly Theme[]): StyleLookup {
  const highlighters = themes.map((theme, themeIndex) => {
    return tagHighlighter(
      theme.rules.map((rule, ruleIndex) => ({
        tag: rule.tag,
        class: `${themeIndex}-${ruleIndex}`,
      })),
    )
  })
  const stylesByClasses = new DefaultMap<string, TokenStyle[]>((classes) => {
    const ruleIndexes: number[][] = themes.map(() => [])
    for (const name of classes ? classes.split(' ') : []) {
      const [themeIndex, ruleIndex] = name.split('-').map(Number)
      ruleIndexes[themeIndex].push(ruleIndex)
    }
    return themes.map((theme, themeIndex) => {
      const style = { color: theme.fg, fontStyle: FontStyle.None as number }
      for (const ruleIndex of ruleIndexes[themeIndex].toSorted((a, b) => a - b)) {
        const rule = theme.rules[ruleIndex]
        style.color = rule.color ?? style.color
        style.fontStyle |= getFontStyle(rule)
      }
      return style
    })
  })

  return { highlighters, getStyles: (classes) => stylesByClasses.get(classes) }
}

export interface ClassToken {
  content: string
  /**
   * The start of the token, counted from `from`.
   */
  offset: number
  classes: string
}

/**
 * Returns the tokens of each line of `code.slice(from)`. The tree is the tree
 * of the whole `code`.
 */
export function tokenizeTree(
  code: string,
  tree: Tree,
  from: number,
  highlighters: readonly Highlighter[],
): ClassToken[][] {
  let line: ClassToken[] = []
  const lines = [line]
  let offset = 0
  highlightCode(
    code,
    tree,
    highlighters,
    (content, classes) => {
      const last = line.at(-1)
      if (last?.classes === classes) {
        last.content += content
      } else {
        line.push({ content, offset, classes })
      }
      offset += content.length
    },
    () => {
      const last = line.at(-1)
      if (last?.content.endsWith('\r')) {
        last.content = last.content.slice(0, -1)
        if (!last.content) {
          line.pop()
        }
      }
      line = []
      lines.push(line)
      offset += 1
    },
    from,
  )
  return lines
}
