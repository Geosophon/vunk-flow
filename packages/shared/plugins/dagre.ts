import type LogicFlow from '@logicflow/core'
import type { BaseNodeModel } from '@logicflow/core'
import { Graph } from '@antv/graphlib'
import { DagreLayout, type DagreLayoutOptions } from '@antv/layout'
import type { Graph as LayoutGraph } from '@antv/layout/lib/types'

interface DagreNodeData {
  x: number
  y: number
  width: number
  height: number
}

function resolveNodeSize(node: BaseNodeModel): [number, number] {
  const properties = node.properties as {
    width?: number
    height?: number
  } | undefined
  const width = properties?.width ?? node.width ?? 1
  const height = properties?.height ?? node.height ?? 1
  return [Math.max(width, 1), Math.max(height, 1)]
}

export class Dagre {
  static pluginName = 'dagre'
  lf!: LogicFlow
  container: HTMLElement | null = null
  option: Partial<DagreLayoutOptions>

  constructor({ options }: { options: Record<string, unknown> }) {
    this.option = options as Partial<DagreLayoutOptions>
  }

  render (lf: LogicFlow, container: HTMLElement) {
    this.lf = lf
    this.container = container
  }

  private resolveRankdir () {
    if (this.option.rankdir) {
      return this.option.rankdir
    }

    const container = this.container ?? this.lf.container
    if (!container) {
      return 'LR'
    }

    const isRtl
      = container.matches(':dir(rtl)')
        || getComputedStyle(container).direction === 'rtl'

    return isRtl ? 'RL' : 'LR'
  }

  async layout () {
    const { nodes, edges } = this.lf.graphModel
    const rankdir = this.resolveRankdir()
    const layoutOptions: DagreLayoutOptions = {
      ...this.option,
      rankdir,
      nodeSize (node) {
        const { width, height } = node.data as DagreNodeData
        return [width, height]
      },
    }

    const layoutInstance = new DagreLayout(layoutOptions)

    const graph = new Graph({
      nodes: nodes.map(node => ({
        id: node.id,
        data: (() => {
          const [width, height] = resolveNodeSize(node)
          return {
            x: node.x,
            y: node.y,
            width,
            height,
          }
        })(),
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.sourceNodeId,
        target: edge.targetNodeId,
        data: {},
      })),

    })

    const layoutData = await layoutInstance.execute(graph as unknown as LayoutGraph)

    layoutData.nodes?.forEach((node) => {
      const data = node.data as DagreNodeData
      this.lf.graphModel.moveNode2Coordinate(
        node.id as string,
        data.x,
        data.y,
      )
    })

    this.lf.fitView()
  }
}
