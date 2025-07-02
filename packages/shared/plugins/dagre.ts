import type LogicFlow from '@logicflow/core'
import type { BaseNodeModel } from '@logicflow/core'
import { Graph } from '@antv/graphlib'
import { DagreLayout, type DagreLayoutOptions } from '@antv/layout'

export class Dagre {
  static pluginName = 'dagre'
  lf: LogicFlow
  option: DagreLayoutOptions
  render (lf: any) {
    this.lf = lf
  }

  async layout () {
    const { nodes, edges } = this.lf.graphModel

    const layoutInstance = new DagreLayout({
      rankdir: 'LR', // 设置为左右布局
      nodeSize (node) {
        const { width, height } = node.data.properties
        return [width, height]
      },
    } as DagreLayoutOptions)

    const graph = new Graph({
      nodes: nodes.map(node => ({
        id: node.id,
        data: node,
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.sourceNodeId,
        target: edge.targetNodeId,
        data: edge,
      })),

    })

    const layoutData = await layoutInstance.execute(graph, {
      nodeSize (node) {
        const { width, height } = node.data
        return [width, height]
      },
    })

    layoutData.nodes?.forEach((node) => {
      const data = node.data as BaseNodeModel
      this.lf.graphModel.moveNode2Coordinate(
        node.id as string,
        data.x,
        data.y,
      )
    })

    this.lf.fitView()
  }
}
