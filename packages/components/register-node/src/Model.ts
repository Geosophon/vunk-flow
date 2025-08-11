import type LogicFlow from '@logicflow/core'
import type { __VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import type { AnchorConfig } from './types'
import { VueNodeModel } from '@logicflow/vue-node-registry'
import { MagnetRule } from './const'

export class RegisterNodeModel extends VueNodeModel {
  anchorsContext: __VkAnchorSegment.AnchorSegmentRendererContext = { items: [], attrs: {} }

  setAttributes () {}

  initNodeData (data: LogicFlow.NodeConfig): void {
    super.initNodeData(data)

    const isLoop = (node_id: string, target_node_id: string) => {
      if (node_id === target_node_id) {
        return true
      }

      const up_node_list = this.graphModel.getNodeIncomingNode(node_id)
      for (const index in up_node_list) {
        const item = up_node_list[index]
        if (item.id === target_node_id) {
          return true
        }
        else {
          const result = isLoop(item.id, target_node_id)
          if (result) {
            return true
          }
        }
      }
      return false
    }

    this.sourceRules.push({
      message: '不可循环连线',
      validate: (sourceNode, targetNode) => {
        if (!sourceNode || !targetNode) {
          return false
        }
        return !isLoop(sourceNode.id, targetNode.id)
      },
    })

    this.sourceRules.push({
      message: '只允许从主动的锚点连出',
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor: AnchorConfig,
      ) => {
        return sourceAnchor.magnetRule === MagnetRule.active
      },
    })

    this.targetRules.push({
      message: '只允许连接到被动的锚点',
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor,
        targetAnchor: AnchorConfig,
      ) => {
        return targetAnchor.magnetRule === MagnetRule.passive
      },
    })

    this.sourceRules.push({
      message: '不能重复连接到同一个目标节点',
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor: AnchorConfig,
        targetAnchor: AnchorConfig,
      ) => {
        if (!sourceNode || !targetNode) {
          return false
        }
        const edges = this.graphModel.edges
        return !edges.some((edge) => {
          return edge.sourceNodeId === sourceNode.id
            && edge.targetNodeId === targetNode.id
            && edge.sourceAnchorId === sourceAnchor.id
            && edge.targetAnchorId === targetAnchor.id
        })
      },
    })
  }

  getOutlineStyle () { // 不显示轮廓, 交给节点自定义实现
    const style = super.getOutlineStyle()
    style.stroke = 'none'
    if (style.hover) {
      style.hover.stroke = 'none'
    }
    return style
  }

  getNodeStyle () {
    return {
      // 可让阴影边框能超出部分显示
      overflow: 'visible',

    }
  }
}
