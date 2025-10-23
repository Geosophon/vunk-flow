import type { App } from 'vue'
import VkAppNodeLoop from './src/index.vue'

export * as __VkAppNodeLoop from './src/types'

VkAppNodeLoop.install = (app: App): void => {
  app.component(VkAppNodeLoop.name || 'VkAppNodeLoop', VkAppNodeLoop)
}
export {
  VkAppNodeLoop,
}
export default VkAppNodeLoop
