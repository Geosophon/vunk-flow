import type { App } from 'vue'
import VkRegisterNode from './src/index.vue'

export * from './src/const'
export { RegisterNodeModel } from './src/Model'
export * as __VkRegisterNode from './src/types'
export { tryNodeModel, useNodeModel, useNodeProperties, useIsRtl } from './src/use'

VkRegisterNode.install = (app: App): void => {
  app.component(VkRegisterNode.name || 'VkRegisterNode', VkRegisterNode)
}
export {
  VkRegisterNode,
}
export default VkRegisterNode
