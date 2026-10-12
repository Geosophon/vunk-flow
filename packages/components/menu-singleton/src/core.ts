import { createGlobalRenderer } from '@vunk/core/components/global-renderer'

export const globalRendererKey = 'vk-menu-singleton'

const { GlobalRenderer, GlobalRendererTemplate } = createGlobalRenderer(globalRendererKey)

export { GlobalRenderer, GlobalRendererTemplate }
