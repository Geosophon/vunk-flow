import type { PropType } from 'vue'
import type { TitleProps } from './types'

export const props = {
  /**
   * @description model;是否展开
   * @default true
   */
  modelValue: {
    type: Boolean,
    default: undefined,
  },

  /**
   * @description model;标题
   * @default true
   */
  title: {
    type: String,
    default: undefined,
  },

  /**
   * @description 表单项的 prop
   */
  titleProps: {
    type: Object as PropType<TitleProps>,
    default: () => ({}),
  },
}

export const emits = {
  'update:modelValue': null,
  'update:title': null,
}
