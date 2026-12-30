import { parse } from 'node:path'

import { type Config, defineConfig } from 'json-schema-to-typescript'

const OPTIONS = {
  additionalProperties: false,
  declarationStyle: 'type',
  ignoreMinAndMaxItems: true,
  unreachableDefinitions: true
} satisfies Partial<Config>

const configure = (path: string): Config => {
  const input = `node_modules/5etools-utils/schema/site/${path}`
  const { name } = parse(input)
  const output = `src/types/5etools/${name}.d.ts`

  return { input, output, ...OPTIONS }
}

export default defineConfig([
  configure('**/bestiary.json'),
  configure('util.json')
])
