import type { App } from 'vue'
import VkResizable from './src/index.vue'

export * as __VkResizable from './src/types'

VkResizable.install = (app: App): void => {
  app.component(VkResizable.name || 'VkResizable', VkResizable)
}
export {
  VkResizable,
}
export default VkResizable
