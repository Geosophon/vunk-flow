import type { App } from 'vue'
import VkAppFieldInput from './src/index.vue'
import VkAppFieldInputTemplate from './src/template.vue'

export * as __VkAppFieldInput from './src/types'

VkAppFieldInput.install = (app: App): void => {
  app.component(VkAppFieldInput.name || 'VkAppFieldInput', VkAppFieldInput)
}
export {
  VkAppFieldInput,
  VkAppFieldInputTemplate,
}
export default VkAppFieldInput
