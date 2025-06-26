import type { PropType } from 'vue'
import type { GetDefaultAnchor } from './types'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  effect: {
    type: Array as PropType<Array<string>>,
    required: false as const,
  },

  getDefaultAnchor: {
    type: Function as PropType<GetDefaultAnchor>,
    required: false as const,
  },
}

export const emits = {
}
