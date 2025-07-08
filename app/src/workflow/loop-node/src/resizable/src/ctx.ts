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

  parentNode: null,

  modules: {
    type: Array<'tl' | 'br'>,
    default: () => ['br'],
  },
}

export const emits = {
}
