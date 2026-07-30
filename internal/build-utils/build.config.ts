import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    './src/index',
  ],
  clean: true,
  declaration: true,
  externals: [
    '@babel/core',
    '@babel/plugin-proposal-decorators',
    'vite',
    'esbuild',
  ],
  rollup: {
    emitCJS: true,
  },
  failOnWarn: false,
})
