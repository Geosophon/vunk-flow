import type LogicFlow from '@logicflow/core'
import type { NormalObject } from '@vunk/shared'

export function dndAddStart (
  lf: LogicFlow,
  nodeConfig: LogicFlow.OnDragNodeConfig,
  fromNodeId?: string,
  anchorId?: string,
  mousedownEvent?: MouseEvent,
  isRtl?: boolean,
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

    const targetNode = lf.graphModel.getNodeModelById(data.id)
    const targetAnchorId = targetNode?.anchors.find(anchor => anchor.magnetRule === 'passive')?.id
    const edgeConfig: LogicFlow.EdgeConfig = {
      sourceNodeId: fromNode.id,
      targetNodeId: data.id,
      sourceAnchorId: anchorId,
    }
    if (targetAnchorId) {
      edgeConfig.targetAnchorId = targetAnchorId
    }

    lf.graphModel.addEdge(edgeConfig) // 添加连线

    // 如果 downEvent 和 upEvent 的位置太近，则视为点击事件, 将节点向偏移一段距离
    if (
      mousedownEvent && upEvent
      && Math.abs(mousedownEvent.clientX - upEvent.clientX) < 5
      && Math.abs(mousedownEvent.clientY - upEvent.clientY) < 5
    ) {
      const offsetX = isRtl ? -250 : 250
      lf.graphModel.moveNode(data.id, offsetX, 0)
    }

    // 清除选中状态
    document.body.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    }))
    fromNode.isSelected = false
  })
}
