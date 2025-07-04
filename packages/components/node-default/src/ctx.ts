import type { PropType } from 'vue'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  anchors: {
    type: Array as PropType<('left' | 'right')[]>,
    default: () => ['left', 'right'],
  },
}

export const emits = {
}
