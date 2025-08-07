import { _VkfInputCtx } from '@vunk/form/components/input'

export const props = {
  ..._VkfInputCtx.props,

  modelValue: null,

  language: {
    type: String,
    default: 'markdown',
  },
}

export const emits = {
  ..._VkfInputCtx.emits,
}
