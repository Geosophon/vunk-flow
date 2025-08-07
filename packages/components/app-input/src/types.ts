import type { BasicSource } from '@vunk/form'
import type { VueComponentPropsType } from '@vunk/shared'
import type Core from './index.vue'

export interface Source<P = string> extends VueComponentPropsType<typeof Core>, BasicSource {
  prop: P
  templateType: 'VkAppInput'
}

export interface OverrideSource<P = string> extends VueComponentPropsType<typeof Core>, BasicSource {
  prop: P
  templateType: 'VkfInput'
}
