import type { PropType } from 'vue'
import type { GetDefaultAnchor } from './types'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  effect: {
    type: Array as PropType<Array<string>>,
    required: false as const,
  },

  getDefaultAnchor: {
    type: Function as PropType<GetDefaultAnchor>,
    required: false as const,
  },

  /**
   * @description 阻止某些元素的的 mousedown 冒泡，以阻止后续拖拽
   */
  stopMousedownClass: {
    type: Array<string>,
    default: () => ['vk-register-stop-mousedown'],
  },

}

export const emits = {
}
