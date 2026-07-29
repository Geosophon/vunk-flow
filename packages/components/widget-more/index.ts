import { App } from 'vue'
import VkWidgetMore from './src/index.vue'
export * as __VkWidgetMore from './src/types'
export { useCopyNode, useDeleteNode, useRenameNode } from './src/use'

VkWidgetMore.install = (app: App): void => {
  app.component(VkWidgetMore.name || 'VkWidgetMore', VkWidgetMore)
}
export {
  VkWidgetMore,
}
export default VkWidgetMore
