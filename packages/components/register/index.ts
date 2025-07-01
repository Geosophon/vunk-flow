import type { App } from 'vue'
import VkRegister from './src/index.vue'
export * from './src/const'
export { RegisterModel } from './src/Model'
export * as __VkRegister from './src/types'

VkRegister.install = (app: App): void => {
  app.component(VkRegister.name || 'VkRegister', VkRegister)
}
export {
  VkRegister,
}
export default VkRegister
