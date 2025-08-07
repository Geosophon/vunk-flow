import type { App } from 'vue'
import VkAppInput from './src/index.vue'
import VkAppInputTemplate from './src/template.vue'

export * as __VkAppInput from './src/types'

VkAppInput.install = (app: App): void => {
  app.component(VkAppInput.name || 'VkAppInput', VkAppInput)
}
export {
  VkAppInput,
  VkAppInputTemplate,
}
export default VkAppInput
