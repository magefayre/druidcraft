import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'

const mocks: Plugin = {
  name: 'vitest-mocks',
  enforce: 'pre',
  resolveId: id => {
    if (/\.svg$/.test(id))
      return `${resolve(import.meta.dirname, 'src/testing/__mocks__')}/svg.ts`

    return undefined
  }
}

export default defineConfig({
  plugins: [react(), mocks],
  resolve: { tsconfigPaths: true },
  test: {
    coverage: {
      exclude: [
        '**/*.json',
        '**/*.module.?(s)css',
        '**/*.svg',
        '**/testing/**'
      ],
      provider: 'v8'
    },
    css: { modules: { classNameStrategy: 'non-scoped' } },
    environment: 'jsdom',
    globals: true,
    isolate: true,
    setupFiles: ['./vitest.setup.ts']
  }
})
