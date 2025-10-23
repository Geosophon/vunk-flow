import type LogicFlow from '@logicflow/core'
import type { __VkAppNode } from '@vunk-flow/components/app-node'

export interface NodeProperties extends __VkAppNode.NodeProperties {
  flowWidth?: number
  flowHeight?: number
  flowId?: string
  flow: LogicFlow.GraphConfigData
}
