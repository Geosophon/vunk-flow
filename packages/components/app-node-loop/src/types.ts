import type LogicFlow from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { NormalObject } from '@vunk/shared'

export interface NodeProperties extends __VkAppNode.NodeProperties {
  flowWidth?: number
  flowHeight?: number
  flowId?: string
  flow: LogicFlow.GraphConfigData
}

export interface LoopNodeContext {
  node: VueNodeModel<NormalObject>
  lf: LogicFlow
  properties: NodeProperties
}
