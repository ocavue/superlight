import { getEntry, type CollectionEntry } from 'astro:content'

interface DocGroup {
  title: string
  docs: CollectionEntry<'docs'>[]
}

const SIDEBAR = [
  { title: 'Getting started', ids: ['quick-start', 'migrate-from-shiki'] },
  {
    title: 'Highlighter',
    ids: ['languages-and-themes', 'dark-mode', 'transformers', 'options'],
  },
  { title: 'Lezer grammars', ids: ['parse-code', 'codemirror', 'prosemirror'] },
]

async function loadDoc(id: string): Promise<CollectionEntry<'docs'>> {
  const doc = await getEntry('docs', id)
  if (!doc) {
    throw new Error(`src/content/docs/${id}.md does not exist`)
  }
  return doc
}

export const docGroups: DocGroup[] = await Promise.all(
  SIDEBAR.map(async ({ title, ids }) => ({ title, docs: await Promise.all(ids.map(loadDoc)) })),
)
