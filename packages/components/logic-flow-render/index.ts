import type { App } from 'vue'
import VkLogicFlowRender from './src/index.vue'

export * as __VkLogicFlowRender from './src/types'

VkLogicFlowRender.install = (app: App): void => {
  app.component(VkLogicFlowRender.name || 'VkLogicFlowRender', VkLogicFlowRender)
}
export {
  VkLogicFlowRender,
}
export default VkLogicFlowRender
