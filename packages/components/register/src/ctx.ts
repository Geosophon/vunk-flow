import type { PropType } from 'vue'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  effect: {
    type: Array as PropType<Array<string>>,
    required: false as const,
  },
}

export const emits = {
}
