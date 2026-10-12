import type LogicFlow from '@logicflow/core'
import type { PropType } from 'vue'
import { sleep } from '@vunk/core/shared/utils-promise'
import { FitView } from './types'

export const props = {
  modelValue: {
    type: Object as PropType<LogicFlow.GraphConfigData>,
    default: () => ({}),
  },

  fitView: {
    type: [Boolean, Object] as PropType<FitView>,
    default: true as FitView,
  },

  fitViewAwait: {
    type: Function as PropType<() => Promise<any>>,
    default: sleep,
  },
}

export const emits = {

}
