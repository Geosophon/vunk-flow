import { App } from 'vue'
import VkAppNodeStart from './src/index.vue'
export * as __VkAppNodeStart from './src/types'

VkAppNodeStart.install = (app: App): void => {
  app.component(VkAppNodeStart.name || 'VkAppNodeStart', VkAppNodeStart)
}
export {
  VkAppNodeStart,
}
export default VkAppNodeStart
