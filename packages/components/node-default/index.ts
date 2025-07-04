import { App } from 'vue'
import VkNodeDefault from './src/index.vue'
export * as __VkNodeDefault from './src/types'

VkNodeDefault.install = (app: App): void => {
  app.component(VkNodeDefault.name || 'VkNodeDefault', VkNodeDefault)
}
export {
  VkNodeDefault,
}
export default VkNodeDefault
