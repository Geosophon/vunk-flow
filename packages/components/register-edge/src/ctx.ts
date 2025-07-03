import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'
import { RegisterEdgeModel } from './Model'
import { RegisterEdgeView } from './View'

const createModel: AnyFunc = () => class DefaultRegisterModel extends RegisterEdgeModel {}
const createView: AnyFunc = () => class DefaultRegisterView extends RegisterEdgeView {}

export const props = {
  type: {
    type: String,
    required: true as const,
  },

  createView: {
    type: Function as PropType<AnyFunc>,
    default: createView,
  },
  createModel: {
    type: Function as PropType<AnyFunc>,
    default: createModel,
  },

}

export const emits = {
}
