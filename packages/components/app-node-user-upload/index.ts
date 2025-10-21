import type { App } from 'vue'
import VkAppNodeUserUpload from './src/index.vue'

export * as VkAppNodeUserUploadConst from './src/const'

export * from './src/static-source-type'
export * as __VkAppNodeUserUpload from './src/types'

VkAppNodeUserUpload.install = (app: App): void => {
  app.component(VkAppNodeUserUpload.name || 'VkAppNodeUserUpload', VkAppNodeUserUpload)
}
export {
  VkAppNodeUserUpload,
}
export default VkAppNodeUserUpload
