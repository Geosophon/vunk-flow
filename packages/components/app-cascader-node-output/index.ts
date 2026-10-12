import type { App } from 'vue'
import VkAppCascaderNodeOutput from './src/index.vue'
import VkAppCascaderNodeOutputTemplate from './src/template.vue'

export * as __VkAppCascaderNodeOutput from './src/types'

VkAppCascaderNodeOutput.install = (app: App): void => {
  app.component(VkAppCascaderNodeOutput.name || 'VkAppCascaderNodeOutput', VkAppCascaderNodeOutput)
}

export {
  VkAppCascaderNodeOutput,
  VkAppCascaderNodeOutputTemplate,
}
export default VkAppCascaderNodeOutput
