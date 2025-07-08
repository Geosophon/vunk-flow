import type LogicFlow from '@logicflow/core'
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

    /**
     * 给边自定义方案，使其支持基于锚点的位置更新边的路径
     * ref: https://github.com/didi/LogicFlow/blob/master/sites/docs/src/tutorial/advanced/node/sql/sqlEdge.ts
     */
    updatePathByAnchor () {
      // TODO
      const sourceNodeModel = this.graphModel.getNodeModelById(this.sourceNodeId)
      const sourceAnchor = sourceNodeModel
        ?.getDefaultAnchor()
        .find(anchor => anchor.id === this.sourceAnchorId)
      const targetNodeModel = this.graphModel.getNodeModelById(this.targetNodeId)
      const targetAnchor = targetNodeModel
        ?.getDefaultAnchor()
        .find(anchor => anchor.id === this.targetAnchorId)

      if (sourceAnchor) {
        const startPoint: LogicFlow.Point = {
          x: sourceAnchor?.x,
          y: sourceAnchor?.y,
        }
        this.updateStartPoint(startPoint)
      }
      if (targetAnchor) {
        const endPoint: LogicFlow.Point = {
          x: targetAnchor?.x,
          y: targetAnchor?.y,
        }
        this.updateEndPoint(endPoint)
      }
      // 这里需要将原有的pointsList设置为空，才能触发bezier的自动计算control点。
      this.pointsList = []
      this.initPoints()
    }
  }
  return RegisterEdgeModelMixing
}
