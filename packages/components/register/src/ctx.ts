import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'
import type { GetDefaultAnchor } from './types'
import { RegisterModel } from './Model'

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  effect: {
    type: Array as PropType<Array<string>>,
    required: false as const,
  },

  /**
   * @description
   */
  createModel: {
    type: Function as PropType<AnyFunc>,
    default: () => RegisterModel,
  },

  /**
   *  @description 获取默认的锚点配置
   */
  getDefaultAnchor: {
    type: Function as PropType<GetDefaultAnchor>,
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
