import type { App } from 'vue'
import VkAppNodeStart from './src/index.vue'

export * as VkAppNodeStartConst from './src/const'
export * as __VkAppNodeStart from './src/types'

VkAppNodeStart.install = (app: App): void => {
  app.component(VkAppNodeStart.name || 'VkAppNodeStart', VkAppNodeStart)
}
export {
  VkAppNodeStart,
}
export default VkAppNodeStart
