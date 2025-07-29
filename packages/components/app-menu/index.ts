import { App } from 'vue'
import VkAppMenu from './src/index.vue'
export * as __VkAppMenu from './src/types'

VkAppMenu.install = (app: App): void => {
  app.component(VkAppMenu.name || 'VkAppMenu', VkAppMenu)
}
export {
  VkAppMenu,
}
export default VkAppMenu
