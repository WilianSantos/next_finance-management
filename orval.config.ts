import { defineConfig } from 'orval'

export default defineConfig({
  api: {
    input: './openapi3.json',
    output: {
      mode: 'tags-split',
      target: './src/client',
      schemas: './src/client/schemas',
      client: 'react-query',
      httpClient: 'axios',
      override: {
        mutator: {
          path: './src/service/customFetcher.ts',
          name: 'customFetcher'
        }
      }
    },
    hooks: {
      afterAllFilesWrite: 'prettier --write ./src/client'
    }
  }
})
