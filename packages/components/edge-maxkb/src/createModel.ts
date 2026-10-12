import { RegisterEdgeModel } from '@vunk-flow/components/register-edge'

export function createModel (): typeof RegisterEdgeModel {
  // ref: https://github.com/1Panel-dev/MaxKB/blob/main/ui/src/workflow/common/edge.ts#L173
  return class EdgeMaxkbModel extends RegisterEdgeModel {
    getArrowStyle () {
      const arrowStyle = super.getArrowStyle()
      arrowStyle.offset = 1
      arrowStyle.verticalLength = 0
      return arrowStyle
    }

    getEdgeStyle () {
      const style = super.getEdgeStyle()
      // svg属性
      style.strokeWidth = 2
      style.stroke = '#BBBFC4'
      style.offset = 0
      return style
    }

    /**
     * 重写此方法，使保存数据是能带上锚点数据。
     */
    getData () {
      const data = super.getData()
      if (data) {
        data.sourceAnchorId = this.sourceAnchorId
        data.targetAnchorId = this.targetAnchorId
      }
      return data
    }

    /**
     * 给边自定义方案，使其支持基于锚点的位置更新边的路径
     */
    updatePathByAnchor () {
      const sourceNodeModel = this.graphModel.getNodeModelById(this.sourceNodeId)
      const sourceAnchor = sourceNodeModel
        ?.getDefaultAnchor()
        .find((anchor: any) => anchor.id === this.sourceAnchorId)

      const targetNodeModel = this.graphModel.getNodeModelById(this.targetNodeId)
      const targetAnchor = targetNodeModel
        ?.getDefaultAnchor()
        .find((anchor: any) => anchor.id === this.targetAnchorId)
      if (sourceAnchor && targetAnchor) {
        const startPoint = {
          x: sourceAnchor.x,
          y: sourceAnchor.y,
        }
        this.updateStartPoint(startPoint)
        const endPoint = {
          x: targetAnchor.x,
          y: targetAnchor.y,
        }

        this.updateEndPoint(endPoint)
      }

      // 这里需要将原有的pointsList设置为空，才能触发bezier的自动计算control点。
      this.pointsList = []
      this.initPoints()
    }

    setAttributes (): void {
      super.setAttributes()
      this.isHitable = true
      this.zIndex = 0
    }
  }
}
