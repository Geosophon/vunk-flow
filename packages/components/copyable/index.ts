import type { App } from 'vue'
import VkCopyable from './src/index.vue'

export * as __VkCopyable from './src/types'

VkCopyable.install = (app: App): void => {
  app.component(VkCopyable.name || 'VkCopyable', VkCopyable)
}
export {
  VkCopyable,
}
export default VkCopyable
