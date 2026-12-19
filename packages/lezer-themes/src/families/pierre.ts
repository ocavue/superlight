import { tags as t } from '@lezer/highlight'

import type { LezerThemeRule } from '../types.ts'

interface PierrePalette {
  comment: string
  string: string
  number: string
  keyword: string
  regexp: string
  func: string
  type: string
  variable: string
  operator: string
  punctuation: string
  constant: string
  parameter: string
  namespace: string
  decorator: string
  escape: string
  invalid: string
  tag: string
  attribute: string
}

// Follows https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/createTheme.ts#L224-L1566
export function createPierreRules({
  comment,
  string,
  number,
  keyword,
  regexp,
  func,
  type,
  variable,
  operator,
  punctuation,
  constant,
  parameter,
  namespace,
  decorator,
  escape,
  invalid,
  tag,
  attribute,
}: PierrePalette): LezerThemeRule[] {
  return [
    { tag: [t.comment, t.quote], color: comment },
    { tag: [t.keyword, t.special(t.brace), t.url], color: keyword },
    {
      tag: [
        t.definitionKeyword,
        t.function(t.operator),
        t.function(t.punctuation),
        t.typeName,
        t.className,
      ],
      color: type,
    },
    {
      tag: [
        t.self,
        t.constant(t.variableName),
        t.constant(t.definition(t.variableName)),
        t.standard(t.variableName),
        t.special(t.variableName),
        t.namespace,
        t.labelName,
        t.changed,
      ],
      color: namespace,
    },
    { tag: [t.number, t.bool, t.null], color: number },
    { tag: [t.atom, t.literal, t.color], color: constant },
    { tag: [t.operator, t.constant(t.className)], color: operator },
    {
      tag: [t.derefOperator, t.punctuation, t.documentMeta, t.processingInstruction],
      color: punctuation,
    },
    { tag: [t.string, t.attributeValue, t.monospace, t.inserted], color: string },
    { tag: t.regexp, color: regexp },
    { tag: t.escape, color: escape },
    { tag: [t.variableName, t.propertyName], color: variable },
    { tag: t.local(t.definition(t.variableName)), color: parameter },
    {
      tag: [
        t.function(t.variableName),
        t.function(t.definition(t.variableName)),
        t.standard(t.function(t.variableName)),
        t.function(t.propertyName),
        t.function(t.definition(t.propertyName)),
        t.macroName,
        t.link,
      ],
      color: func,
    },
    { tag: t.meta, color: decorator },
    { tag: [t.tagName, t.unit, t.heading, t.deleted], color: tag },
    { tag: t.attributeName, color: attribute },
    { tag: t.emphasis, color: keyword, fontStyle: 'italic' },
    { tag: t.strong, color: constant, fontWeight: 'bold' },
    { tag: t.strikethrough, textDecoration: 'line-through' },
    { tag: t.invalid, color: invalid },
  ]
}
