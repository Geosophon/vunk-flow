import { App } from 'vue'
import VkAppNodeAiChat from './src/index.vue'
export * as __VkAppNodeAiChat from './src/types'

VkAppNodeAiChat.install = (app: App): void => {
  app.component(VkAppNodeAiChat.name || 'VkAppNodeAiChat', VkAppNodeAiChat)
}
export {
  VkAppNodeAiChat,
}
export default VkAppNodeAiChat
