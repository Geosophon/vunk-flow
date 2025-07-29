import type { PropType } from 'vue'

export const props = {
  type: {
    type: String,
    default: 'VkAppNode',
  },
  anchors: {
    type: Array as PropType<('left' | 'right')[]>,
    default: () => ['left', 'right'],
  },

}

export const emits = {
}
