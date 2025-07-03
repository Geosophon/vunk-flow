import type { GConstructor } from '@vunk/core'
import { BezierEdgeModel } from '@logicflow/core'
import { action, observable } from 'mobx'

export class RegisterEdgeModel extends RegisterEdgeModelMixin(BezierEdgeModel) {

}

export function RegisterEdgeModelMixin<
  TBase extends GConstructor,
> (Base: TBase) {
  class RegisterEdgeModelMixing extends Base {
    @observable labelWidth: number
    @observable labelHeight: number
    @action setLabelSize (width: number, height: number) {
      this.labelWidth = width
      this.labelHeight = height
    }
  }
  return RegisterEdgeModelMixing
}
