import type LogicFlow from '@logicflow/core'
import type { NormalObject } from '@vunk/shared'

export function dndAddStart (
  lf: LogicFlow,
  nodeConfig: LogicFlow.OnDragNodeConfig,
  fromNodeId?: string,
  anchorId?: string,
  mousedownEvent?: MouseEvent,
) {
  lf.dnd.startDrag(nodeConfig)

  const fromNode = fromNodeId
    ? lf.graphModel.getNodeModelById(fromNodeId)
    : undefined

  if (!fromNode) {
    return
  }

  lf.once('node:dnd-add', (e) => {
    const data = e.data
    const upEvent: MouseEvent = (e as NormalObject).e

    lf.graphModel.addEdge({ // 添加连线
      sourceNodeId: fromNode.id,
      targetNodeId: data.id,
      sourceAnchorId: anchorId,
    })

    // 如果 downEvent 和 upEvent 的位置太近，则视为点击事件, 将节点向右偏移一段距离
    if (
      mousedownEvent && upEvent
      && Math.abs(mousedownEvent.clientX - upEvent.clientX) < 5
      && Math.abs(mousedownEvent.clientY - upEvent.clientY) < 5
    ) {
      lf.graphModel.moveNode(data.id, 250, 0)
    }

    // 清除选中状态
    document.body.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    }))
    fromNode.isSelected = false
  })
}
