import type { PropType } from 'vue'

export const props = {
  type: {
    type: String,
    default: 'VkAppNode',
  },
  anchors: {
    type: Array as PropType<('start' | 'end' | 'left' | 'right' | 'segment')[]>,
    default: () => ['segment'],
  },

  /**
   * @description 阻止某些元素的 pointerdown/mousedown 冒泡，以阻止后续拖拽
   */
  stopMousedownClass: {
    type: Array<string>,
    default: () => [
      'vk-register-node-stop-mousedown',
      'el-textarea',
      'el-input',
      'el-select',
    ],
  },
  /**
   * @description 阻止某些元素的的 wheel 冒泡，以阻止后续滚轮事件
   */
  stopWheelClass: {
    type: Array<string>,
    default: () => [
      'vk-register-node-stop-wheel',
      'el-textarea',
    ],
  },

  collapseClass: null,

  getDefaultAnchor: null,

  bodyGap: {
    type: String,
  },

  labelReadonly: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
}
