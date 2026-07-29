import { App } from 'vue'
import VkCollapse from './src/index.vue'
export * as __VkCollapse from './src/types'
export { tryCollapse } from './src/use'

VkCollapse.install = (app: App): void => {
  app.component(VkCollapse.name || 'VkCollapse', VkCollapse)
}
export {
  VkCollapse,
}
export default VkCollapse
