import { App } from 'vue'
import VkAppFlow from './src/index.vue'
export * as __VkAppFlow from './src/types'

VkAppFlow.install = (app: App): void => {
  app.component(VkAppFlow.name || 'VkAppFlow', VkAppFlow)
}
export {
  VkAppFlow,
}
export default VkAppFlow
