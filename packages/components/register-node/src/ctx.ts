import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'
import type { GetDefaultAnchor } from './types'
import { RegisterNodeModel } from './Model'
import { RegisterNodeView } from './View'

const createModel: AnyFunc = () => class DefaultRegisterModel extends RegisterNodeModel {}

const createView: AnyFunc = () => class DefaultRegisterView extends RegisterNodeView {}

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
   *  @description class VueNodeView
   */
  createModel: {
    type: Function as PropType<AnyFunc>,
    default: createModel,
  },

  /**
   * @description class VueNodeView
   */
  createView: {
    type: Function as PropType<AnyFunc>,
    default: createView,
  },

  /**
   *  @description 获取默认的锚点配置
   */
  getDefaultAnchor: {
    type: Function as PropType<GetDefaultAnchor>,
  },

  /**
   * @description 阻止某些元素的 pointerdown/mousedown 冒泡，以阻止后续拖拽
   */
  stopMousedownClass: {
    type: Array<string>,
    default: () => ['vk-register-node-stop-mousedown'],
  },
  /**
   * @description 阻止某些元素的的 wheel 冒泡，以阻止后续滚轮事件
   */
  stopWheelClass: {
    type: Array<string>,
    default: () => ['vk-register-node-stop-wheel'],
  },

  /**
   * @description 给 lf-node-content 添加额外的 class
   */
  contentClass: {
    type: Object,
  },

}

export const emits = {
}
