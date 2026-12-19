import { sleep } from '@ocavue/utils'
import { x } from 'tinyexec'
import * as v from 'valibot'

const REPO = 'ocavue/superlight'
const WORKFLOW_FILE = 'release.yml'
const CONCURRENCY = 8

function run(command: string, ...args: string[]) {
  return x(command, args, { nodeOptions: { stdio: 'inherit' }, throwOnError: true })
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
  const untrusted: string[] = []
  const iterator = names.values()
  const total = names.length
  let current = 0
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (const name of iterator) {
        const trusted = await isTrusted(name)
        current += 1
        console.log(`[${current}/${total}] ${name}: ${trusted ? 'trusted' : 'untrusted'}`)
        if (!trusted) {
          untrusted.push(name)
        }
      }
    }),
  )
  return untrusted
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

  await run('pnpm', 'run', 'ci:publish')

  const names = await getPublicPackageNames()
  const [firstName] = names
  if (!firstName) {
    return
  }
  await promptForOtp(firstName)

  for (const name of await findUntrustedPackages(names)) {
    await addTrustedPublisher(name)
    await sleep(2000)
  }

  console.log('Done.')
}

await main()
