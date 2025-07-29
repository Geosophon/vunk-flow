import type LogicFlow from '@logicflow/core'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'

export const props = {
  formsRef: {
    type: Function as PropType<AnyFunc>,
    default: undefined,
  },
  defaultData: {
    type: Object as PropType<LogicFlow.GraphConfigData>,
    default: () => ({}),
  },

  defaultOptions: {
    type: Object as PropType<__VkLogicFlow.DefaultOptions>,
    default: () => ({}),
  },
}

export const emits = {
}
