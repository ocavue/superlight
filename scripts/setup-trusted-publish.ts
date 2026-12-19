import { sleep } from '@ocavue/utils'
import { x } from 'tinyexec'
import * as v from 'valibot'

const REPO = 'ocavue/superlight'
const WORKFLOW_FILE = 'release.yml'
const CONCURRENCY = 8

function run(command: string, ...args: string[]) {
  return x(command, args, { nodeOptions: { stdio: 'inherit' }, throwOnError: true })
}

async function filterConcurrent(
  names: string[],
  predicate: (name: string) => Promise<boolean>,
): Promise<string[]> {
  const matched: string[] = []
  const iterator = names.values()
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (const name of iterator) {
        if (await predicate(name)) {
          matched.push(name)
        }
      }
    }),
  )
  return matched
}

async function runConcurrent<T>(
  items: T[],
  callback: (item: T) => Promise<string|undefined>,
): Promise<void> {
  const iterator = items.values()
  let total = items.length
  let current = 0
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (const item of iterator) {
        const result = await callback(item)

        current +=1
        console.log(`[${current}/${total}] ${result ?? ''}`)
      }
    }),
  )
}

async function getPublicPackageNames(): Promise<string[]> {
  const { stdout } = await x('pnpm', ['list', '-r', '--depth', '-1', '--json'], {
    throwOnError: true,
  })
  if (!stdout.trim()) {
    return []
  }

  const PackagesSchema = v.array(
    v.object({
      name: v.string(),
      private: v.optional(v.boolean()),
    }),
  )
  return v
    .parse(PackagesSchema, JSON.parse(stdout))
    .filter((pkg) => !pkg.private)
    .map((pkg) => pkg.name)
}

async function ensureAuth(tool: 'pnpm' | 'npm'): Promise<void> {
  const { exitCode, stdout } = await x(tool, ['whoami'])
  if (exitCode === 0) {
    console.log(`Logged in to ${tool} as ${stdout.trim()}.`)
    return
  }
  console.log(`Not logged in to ${tool}. Starting \`${tool} login\`...`)
  await run(tool, 'login')
}

async function isNewPackage(name: string): Promise<boolean> {
  const url = `https://registry.npmjs.org/${name.replace('/', '%2f')}`
  const { ok, status } = await fetch(url, { method: 'HEAD' })
  if (!ok && status !== 404) {
    throw new Error(`Failed to look up ${name}: HTTP ${status}`)
  }
  return status === 404
}

async function publishNewPackages(names: string[]): Promise<void> {
  const newNames: string[] = []

  await runConcurrent(names, async (name) => {
    if (await isNewPackage(name)) {
      newNames.push(name)
      return `${name}: new package`
    }
    return `${name}: already published`
  }
  )


  console.log(`Found ${newNames.length} new packages.`)
  if (newNames.length === 0) {
    return
  }
  const filters = newNames.flatMap((name) => ['--filter', name])
  await run('pnpm', 'publish', '-r', '--access', 'public', '--no-git-checks', ...filters)
}

async function promptForOtp(name: string): Promise<void> {
  await run('npm', 'trust', 'list', name)
}

async function isTrusted(name: string): Promise<boolean> {
  const { exitCode, stdout, stderr } = await x('npm', ['trust', 'list', name, '--json'])
  if (exitCode !== 0) {
    throw new Error(stderr || stdout || `npm trust list failed for ${name}`)
  }

  const trimmed = stdout.trim()
  if (!trimmed) {
    return false
  }

  const TrustConfigSchema = v.object({
    type: v.optional(v.string()),
    repository: v.optional(v.string()),
    file: v.optional(v.string()),
    permissions: v.optional(v.array(v.string())),
  })
  return trimmed
    .split(/\n\s*\n/)
    .map((block) => v.parse(TrustConfigSchema, JSON.parse(block)))
    .some((c) => {
      return (
        c.type === 'github' &&
        c.repository === REPO &&
        c.file === WORKFLOW_FILE &&
        (c.permissions?.includes('createPackage') ?? true)
      )
    })
}

async function findUntrustedPackages(names: string[]): Promise<string[]> {
  let current = 0
  return await filterConcurrent(names, async (name) => {
    const trusted = await isTrusted(name)
    current += 1
    console.log(`[${current}/${names.length}] ${name}: ${trusted ? 'trusted' : 'untrusted'}`)
    return !trusted
  })
}

async function addTrustedPublisher(name: string): Promise<void> {
  await run(
    'npm',
    'trust',
    'github',
    name,
    '--file',
    WORKFLOW_FILE,
    '--repo',
    REPO,
    '--allow-publish',
    '--yes',
  )
}

async function main(): Promise<void> {
  await ensureAuth('npm')
  await ensureAuth('pnpm')

  const names = await getPublicPackageNames()
  const [firstName] = names
  if (!firstName) {
    return
  }

  await publishNewPackages(names)
  await promptForOtp(firstName)

  for (const name of await findUntrustedPackages(names)) {
    await addTrustedPublisher(name)
    await sleep(2000)
  }

  console.log('Done.')
}

await main()
