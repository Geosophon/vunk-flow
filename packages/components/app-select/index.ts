import type { App } from 'vue'
import VkAppSelect from './src/index.vue'
import VkAppSelectTemplate from './src/template.vue'

export * as __VkAppSelect from './src/types'

VkAppSelect.install = (app: App): void => {
  app.component(VkAppSelect.name || 'VkAppSelect', VkAppSelect)
}
export {
  VkAppSelect,
  VkAppSelectTemplate,
}
export default VkAppSelect
