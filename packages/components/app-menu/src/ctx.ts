import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { PropType } from 'vue'

export const props = {

  /**
   * @description 当前节点
   */
  node: {
    type: Object as PropType<VueNodeModel<any>>,
    default: undefined,
  },
}

export const emits = {
}
