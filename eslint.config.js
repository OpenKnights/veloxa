import { defineConfig } from '@king3/eslint-config'

export default defineConfig(
  {
    typescript: true
  },
  {
    rules: {
      'regexp/no-unused-capturing-group': 'off'
    }
  }
)
