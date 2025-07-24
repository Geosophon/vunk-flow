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

  anchorPaneVisible: {
    type: Boolean,
    default: undefined,
  },

}

export const emits = {
  'update:anchorPaneVisible': null,
}
