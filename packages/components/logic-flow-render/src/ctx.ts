import type LogicFlow from '@logicflow/core'
import type { PropType } from 'vue'

export const props = {
  modelValue: {
    type: Object as PropType<LogicFlow.GraphConfigData>,
    default: () => ({}),
  },
}

export const emits = {
  'update:modelValue': null,
}
