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

  getPct: {
    type: Function as PropType<() => number>,
    default: () => 1,
  },

  modules: {
    type: Array<'tl' | 'br'>,
    default: () => ['br'],
  },

  width: {
    type: Number,
  },

  height: {
    type: Number,
  },
}

export const emits = {
  'update:width': null,
  'update:height': null,
}
