import type { __VkAppNode } from '@vunk-flow/components/app-node'
import { PropType } from 'vue'

export const props = {
  header: {
    type: String,
    default: '输出参数',
  },
  data: {
    type: Array<__VkAppNode.Field>,
    default: () => [],
  },
  nodeId: {
    type: String,
    default: '',
  },
}

export const emits = {
}
