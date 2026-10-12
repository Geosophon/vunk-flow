import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  anchors: {
    type: Array as PropType<('start' | 'end' | 'left' | 'right' | 'segment')[]>,
    default: () => ['segment'],
  },

  anchorPaneVisible: {
    type: Boolean,
    default: undefined,
  },

  getDefaultAnchor: {
    type: Function as PropType<AnyFunc>,
    default: undefined,
  },

}

export const emits = {
  'update:anchorPaneVisible': null,
}
