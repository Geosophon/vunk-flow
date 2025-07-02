import type { App } from 'vue'
import VkEdgeMaxkb from './src/index.vue'

export * as __VkEdgeMaxkb from './src/types'

VkEdgeMaxkb.install = (app: App): void => {
  app.component(VkEdgeMaxkb.name || 'VkEdgeMaxkb', VkEdgeMaxkb)
}
export {
  VkEdgeMaxkb,
}
export default VkEdgeMaxkb
