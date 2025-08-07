import type { App } from 'vue'
import VkAppFormTemplates from './src/index.vue'

export * as __VkAppFormTemplates from './src/types'

VkAppFormTemplates.install = (app: App): void => {
  app.component(VkAppFormTemplates.name || 'VkAppFormTemplates', VkAppFormTemplates)
}
export {
  VkAppFormTemplates,
}
export default VkAppFormTemplates
