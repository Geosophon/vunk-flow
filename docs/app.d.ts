/// <reference types="vite/client" />

import 'vike-vue/config'
import 'vike-vue-content/config'

declare module 'virtual:vvc-demos' {
  export const demosByDir: Record<string, import('vike-vue-content/shared/types').ContentDemos>
}

declare module 'virtual:vvc-demo-sources' {
  export const sourcesByDir: Record<string, import('vike-vue-content/shared/types').ContentSources>
}

export {}
