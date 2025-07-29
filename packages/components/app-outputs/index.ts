import { App } from 'vue'
import VkAppOutputs from './src/index.vue'
export * as __VkAppOutputs from './src/types'

VkAppOutputs.install = (app: App): void => {
  app.component(VkAppOutputs.name || 'VkAppOutputs', VkAppOutputs)
}
export {
  VkAppOutputs,
}
export default VkAppOutputs
