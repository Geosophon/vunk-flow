import type LogicFlow from '@logicflow/core'

interface EdgeLike {
  id?: string
  sourceNodeId: string
  targetNodeId: string
  sourceAnchorId?: string
  targetAnchorId?: string
  startPoint?: Partial<LogicFlow.Point>
  endPoint?: Partial<LogicFlow.Point>
  updateStartPoint: (point: LogicFlow.Point) => void
  updateEndPoint: (point: LogicFlow.Point) => void
  updatePathByAnchor?: () => void
}

interface AnchorLike {
  id?: string
  semanticGroup?: string
}

interface GraphNodeLike {
  getAnchorInfo: (anchorId: string) => LogicFlow.Point | undefined
}

interface GraphModelLike {
  getNodeModelById: (id: string) => GraphNodeLike | undefined
  getAnchorIncomingEdge: (anchorId: string) => EdgeLike[] | undefined
  getAnchorOutgoingEdge: (anchorId: string) => EdgeLike[] | undefined
}

interface NodeLike {
  graphModel: GraphModelLike
  isRtl: boolean
  getDefaultAnchor: () => AnchorLike[]
  outgoing: {
    edges: EdgeLike[]
  }
  incoming: {
    edges: EdgeLike[]
  }
}

function uniqueEdges (edges: EdgeLike[]) {
  return Array.from(new Set(edges))
}

function collectUpdatedEdgeIds (edges: EdgeLike[]) {
  return Array.from(new Set(
    edges
      .map(edge => edge.id)
      .filter((id): id is string => Boolean(id)),
  ))
}

function updateEdgePath (edge: EdgeLike, graphModel: GraphModelLike) {
  if (edge.updatePathByAnchor) {
    edge.updatePathByAnchor()
    return
  }

  const sourceNode = graphModel.getNodeModelById(edge.sourceNodeId)
  const sourceAnchor = (edge.sourceAnchorId ? sourceNode?.getAnchorInfo(edge.sourceAnchorId) : undefined)
    || { x: edge.startPoint?.x, y: edge.startPoint?.y }
  if (sourceAnchor.x !== undefined && sourceAnchor.y !== undefined) {
    edge.updateStartPoint({ x: sourceAnchor.x, y: sourceAnchor.y })
  }

  const targetNode = graphModel.getNodeModelById(edge.targetNodeId)
  const targetAnchor = (edge.targetAnchorId ? targetNode?.getAnchorInfo(edge.targetAnchorId) : undefined)
    || { x: edge.endPoint?.x, y: edge.endPoint?.y }
  if (targetAnchor.x !== undefined && targetAnchor.y !== undefined) {
    edge.updateEndPoint({ x: targetAnchor.x, y: targetAnchor.y })
  }
}

function getAnchorSnapshots (node: NodeLike, rtl: boolean) {
  const previousRtl = node.isRtl
  node.isRtl = rtl
  const anchors = node.getDefaultAnchor().map(anchor => ({
    id: anchor.id,
    semanticGroup: anchor.semanticGroup,
  }))
  node.isRtl = previousRtl
  return anchors
}

function remapEdgeAnchorIds (
  edges: EdgeLike[],
  previousById: Map<string, AnchorLike>,
  nextBySemantic: Map<string, AnchorLike>,
  anchorIdKey: 'sourceAnchorId' | 'targetAnchorId',
) {
  edges.forEach((edge) => {
    const currentAnchorId = edge[anchorIdKey]
    if (!currentAnchorId) return
    const previousAnchor = previousById.get(currentAnchorId)
    if (!previousAnchor?.semanticGroup) {
      return
    }

    const nextAnchor = nextBySemantic.get(previousAnchor.semanticGroup)
    if (nextAnchor?.id && nextAnchor.id !== currentAnchorId) {
      edge[anchorIdKey] = nextAnchor.id
    }
  })
}

// 使用示例： updateEdgesByAnchor(lf, 'node123_anchor_left')
export function updateEdgesByAnchor (
  lf: LogicFlow,
  anchorId?: string,
) {
  if (!anchorId)
    return []

  const graphModel = lf.graphModel as unknown as GraphModelLike
  const incoming = graphModel.getAnchorIncomingEdge(anchorId) || []
  const outgoing = graphModel.getAnchorOutgoingEdge(anchorId) || []
  const edges = uniqueEdges([...incoming, ...outgoing])

  edges.forEach(edge => updateEdgePath(edge, graphModel))
  return collectUpdatedEdgeIds(edges)
}

export function updateEdgesByNode (node: NodeLike) {
  const edges = uniqueEdges([
    ...node.outgoing.edges,
    ...node.incoming.edges,
  ])

  edges.forEach(edge => updateEdgePath(edge, node.graphModel))
  return collectUpdatedEdgeIds(edges)
}

export function syncEdgesBySemanticAnchor (
  node: NodeLike,
  fromRtl: boolean,
  toRtl: boolean,
) {
  const previousAnchors = getAnchorSnapshots(node, fromRtl)
  const nextAnchors = getAnchorSnapshots(node, toRtl)
  const previousById = new Map(
    previousAnchors
      .filter(anchor => anchor.id)
      .map(anchor => [anchor.id!, anchor]),
  )
  const nextBySemantic = new Map(
    nextAnchors
      .filter(anchor => anchor.id && anchor.semanticGroup)
      .map(anchor => [anchor.semanticGroup!, anchor]),
  )

  remapEdgeAnchorIds(node.outgoing.edges, previousById, nextBySemantic, 'sourceAnchorId')
  remapEdgeAnchorIds(node.incoming.edges, previousById, nextBySemantic, 'targetAnchorId')

  return collectUpdatedEdgeIds(uniqueEdges([
    ...node.outgoing.edges,
    ...node.incoming.edges,
  ]))
}
