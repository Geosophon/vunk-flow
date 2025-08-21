import type LogicFlow from '@logicflow/core'

// 使用示例： updateEdgesByAnchor(lf, 'node123_anchor_left')
export function updateEdgesByAnchor (
  lf: LogicFlow,
  anchorId?: string,
) {
  if (!anchorId)
    return []

  const graphModel = lf.graphModel
  // 取到所有以该 anchor 为终点/起点的边（返回的是 edge model 实例数组）
  const incoming = graphModel.getAnchorIncomingEdge(anchorId) || []
  const outgoing = graphModel.getAnchorOutgoingEdge(anchorId) || []

  const updatedEdgeIds: string[] = []

  // 更新所有以此 anchor 为终点的边（targetAnchorId === anchorId）
  incoming.forEach((edge) => {
    const targetNode = graphModel.getNodeModelById(edge.targetNodeId)
    // 优先通过节点模型拿到 anchor info（坐标）
    const anchorInfo = targetNode?.getAnchorInfo(edge.targetAnchorId) || { x: edge.endPoint?.x, y: edge.endPoint?.y }
    if (anchorInfo && (anchorInfo.x !== undefined && anchorInfo.y !== undefined)) {
      edge.updateEndPoint({ x: anchorInfo.x, y: anchorInfo.y })
      edge.id && updatedEdgeIds.push(edge.id)
    }
  })

  // 更新所有以此 anchor 为起点的边（sourceAnchorId === anchorId）
  outgoing.forEach((edge) => {
    const sourceNode = graphModel.getNodeModelById(edge.sourceNodeId)
    const anchorInfo = sourceNode?.getAnchorInfo(edge.sourceAnchorId) || { x: edge.startPoint?.x, y: edge.startPoint?.y }
    if (anchorInfo && (anchorInfo.x !== undefined && anchorInfo.y !== undefined)) {
      edge.updateStartPoint({ x: anchorInfo.x, y: anchorInfo.y })
      edge.id && updatedEdgeIds.push(edge.id)
    }
  })

  // 返回已经更新的 edge id 列表（方便做日志或触发其他处理）
  return Array.from(new Set(updatedEdgeIds))
}
