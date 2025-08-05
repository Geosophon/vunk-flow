import type { BasicSource } from '@vunk/form'
import type { Merge, VueComponentPropsType } from '@vunk/shared'
import type { FormItemProps } from 'element-plus'
import type Core from './index.vue'

export interface Source<T = string> extends BasicSource,
  VueComponentPropsType<typeof Core>,
  Partial<
    Merge<FormItemProps, { prop: any }>
  > {
  prop: T
  templateType: 'VkAppCascaderNodeOutput'
}
