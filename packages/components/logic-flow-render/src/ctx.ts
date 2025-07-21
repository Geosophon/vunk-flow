import type LogicFlow from '@logicflow/core'
import type { PropType } from 'vue'

export const props = {
  modelValue: {
    type: Object as PropType<LogicFlow.GraphConfigData>,
    default: () => ({}),
  },

  fitView: {
    type: [Boolean, Object] as PropType<boolean | {
      verticalOffset?: number
      horizontalOffset?: number
    }>,
    default: true,
  },
}

export const emits = {

}
