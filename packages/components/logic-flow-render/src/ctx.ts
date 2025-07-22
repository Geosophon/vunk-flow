import type LogicFlow from '@logicflow/core'
import type { PropType } from 'vue'
import { sleep } from '@vunk/core/shared/utils-promise'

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

  fitViewAwait: {
    type: Function as PropType<() => Promise<void>>,
    default: sleep,
  },
}

export const emits = {

}
