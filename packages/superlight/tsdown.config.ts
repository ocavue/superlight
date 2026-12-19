import { defineConfig, type UserConfig } from 'tsdown'

const entry = ['src/index.ts', 'src/core.ts', 'src/langs/*.ts', 'src/themes/*.ts']

const config: UserConfig[] = defineConfig([
  { entry, dts: false, fixedExtension: false },
  { entry, dts: { dtsOnly: true }, fixedExtension: false },
])

export default config
