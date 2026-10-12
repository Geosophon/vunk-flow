import type { App } from 'vue'
import VkAppNodeIfElse from './src/index.vue'

export * as VkAppNodeIfElseConst from './src/const'

export * from './src/static-logical'
export * from './src/static-operator'

export * as __VkAppNodeIfElse from './src/types'

VkAppNodeIfElse.install = (app: App): void => {
  app.component(VkAppNodeIfElse.name || 'VkAppNodeIfElse', VkAppNodeIfElse)
}
export {
  VkAppNodeIfElse,
}
export default VkAppNodeIfElse
