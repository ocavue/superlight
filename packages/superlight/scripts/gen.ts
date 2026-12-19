import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { bundledThemesInfo } from 'lezer-themes'

import { aliases } from './aliases.ts'

const DESCRIPTION = /^(.+) grammar for Lezer$/
const MARKDOWN_LANGS = new Set(['markdown', 'mdc', 'mdx'])

interface LanguageInfo {
  id: string
  name: string
  aliases: string[]
}

function loadLanguages(grammarsDir: string): LanguageInfo[] {
  const ids = readdirSync(grammarsDir).toSorted()
  for (const id of Object.keys(aliases)) {
    if (!ids.includes(id)) {
      throw new Error(`scripts/aliases.ts names "${id}". Expected a directory in grammars/.`)
    }
  }
  return ids.map((id) => {
    const pkgJson = JSON.parse(readFileSync(join(grammarsDir, id, 'package.json'), 'utf8')) as {
      description: string
    }
    const name = DESCRIPTION.exec(pkgJson.description)?.[1]
    if (!name) {
      throw new Error(`Unexpected description in grammars/${id}/package.json`)
    }
    return { id, name, aliases: aliases[id] ?? [] }
  })
}

function quote(value: string): string {
  return value.includes("'") ? JSON.stringify(value) : `'${value}'`
}

function quoteAll(values: readonly string[]): string {
  return `[${values.map(quote).join(', ')}]`
}

function resetDir(dir: string): void {
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir)
}

function generateLanguageFiles(languages: readonly LanguageInfo[], dir: string): void {
  resetDir(dir)
  for (const { id, name, aliases } of languages) {
    const isMarkdown = MARKDOWN_LANGS.has(id)
    const isHtml = id === 'html'
    const source = [
      isHtml
        ? `import { configureHtmlNesting, parser as htmlParser } from 'lezer-grammars/html'`
        : `import { parser } from 'lezer-grammars/${id}'`,
      `import type { Language } from 'lezer-highlighter'`,
      '',
      ...(isMarkdown ? [`import { nestFencedCode } from '../markdown.ts'`, ''] : []),
      ...(isHtml
        ? [`const parser = htmlParser.configure({ wrap: configureHtmlNesting() })`, '']
        : []),
      `const lang: Language = {`,
      `  name: ${quote(id)},`,
      `  displayName: ${quote(name)},`,
      ...(aliases.length > 0 ? [`  aliases: ${quoteAll(aliases)},`] : []),
      `  parser,`,
      ...(isMarkdown ? [`  nest: (getParser) => nestFencedCode(parser, getParser),`] : []),
      `}`,
      '',
      `export default lang`,
      '',
    ].join('\n')
    writeFileSync(join(dir, `${id}.ts`), source, 'utf8')
  }
}

function generateLanguagesFile(languages: readonly LanguageInfo[], outPath: string): void {
  const names = languages.flatMap((language) => [language.id, ...language.aliases])
  const source = [
    `import type { BundledLanguageInfo } from 'lezer-highlighter'`,
    '',
    `export type BundledLanguage =`,
    ...names.map((name) => `  | ${quote(name)}`),
    '',
    `export const bundledLanguagesInfo: BundledLanguageInfo[] = [`,
    ...languages.flatMap(({ id, name, aliases }) => [
      `  {`,
      `    id: ${quote(id)},`,
      `    name: ${quote(name)},`,
      ...(aliases.length > 0 ? [`    aliases: ${quoteAll(aliases)},`] : []),
      `    import: () => import('./langs/${id}.ts'),`,
      `  },`,
    ]),
    `]`,
    '',
  ].join('\n')
  writeFileSync(outPath, source, 'utf8')
}

function generateThemeFiles(dir: string): void {
  resetDir(dir)
  for (const { id } of bundledThemesInfo) {
    writeFileSync(
      join(dir, `${id}.ts`),
      `export { theme as default } from 'lezer-themes/${id}'\n`,
      'utf8',
    )
  }
}

function generateThemesFile(outPath: string): void {
  const source = [
    `import type { BundledThemeInfo } from 'lezer-highlighter'`,
    '',
    `export const bundledThemesInfo: BundledThemeInfo[] = [`,
    ...bundledThemesInfo.flatMap(({ id, displayName, type }) => [
      `  {`,
      `    id: ${quote(id)},`,
      `    displayName: ${quote(displayName)},`,
      `    type: ${quote(type)},`,
      `    import: () => import('./themes/${id}.ts'),`,
      `  },`,
    ]),
    `]`,
    '',
  ].join('\n')
  writeFileSync(outPath, source, 'utf8')
}

function main(): void {
  const pkgDir = resolve(import.meta.dirname, '..')
  const languages = loadLanguages(resolve(pkgDir, '../../grammars'))
  generateLanguageFiles(languages, join(pkgDir, 'src', 'langs'))
  generateLanguagesFile(languages, join(pkgDir, 'src', 'langs.gen.ts'))
  generateThemeFiles(join(pkgDir, 'src', 'themes'))
  generateThemesFile(join(pkgDir, 'src', 'themes.gen.ts'))
  console.log(
    `Found ${languages.length} languages and ${bundledThemesInfo.length} themes for packages/superlight`,
  )
}

main()
