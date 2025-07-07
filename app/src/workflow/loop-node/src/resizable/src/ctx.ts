import type { PropType } from 'vue'

export const props = {
  modelValue: {
    type: Object as PropType<unknown>,
    default: () => ({}),
  },

  minHeight: {
    type: Number,
  },
  minWidth: {
    type: Number,
  },

  /**
   * 是否只允许调整大小, left top 不可调整为 undefined
   */
  sizeOnly: {
    type: Boolean,
    default: true,
  },

  parentNode: null,
}

export const emits = {
}
