import type { App } from 'vue'
import VkRegisterEdge from './src/index.vue'

export { RegisterEdgeModel, RegisterEdgeModelMixin } from './src/Model'
export * as __VkRegisterEdge from './src/types'
export { RegisterEdgeView, RegisterEdgeViewMixin } from './src/View'

VkRegisterEdge.install = (app: App): void => {
  app.component(VkRegisterEdge.name || 'VkRegisterEdge', VkRegisterEdge)
}
export {
  VkRegisterEdge,
}
export default VkRegisterEdge
