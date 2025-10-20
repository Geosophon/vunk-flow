import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'

export const props = {

  /**
   * @description 当前节点
   */
  node: {
    type: Object as PropType<VueNodeModel<any>>,
    default: undefined,
  },

  anchor: {
    type: Object as PropType<__VkRegisterNode.AnchorConfig>,
    default: undefined,
  },

  propertiesParser: {
    type: Function as PropType<AnyFunc>,
    default: undefined,
  },
}

export const emits = {
}
