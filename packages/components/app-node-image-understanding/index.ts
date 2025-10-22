import type { App } from 'vue'
import VkAppNodeImageUnderstanding from './src/index.vue'

export * as __VkAppNodeImageUnderstanding from './src/types'

VkAppNodeImageUnderstanding.install = (app: App): void => {
  app.component(VkAppNodeImageUnderstanding.name || 'VkAppNodeImageUnderstanding', VkAppNodeImageUnderstanding)
}
export {
  VkAppNodeImageUnderstanding,
}
export default VkAppNodeImageUnderstanding
