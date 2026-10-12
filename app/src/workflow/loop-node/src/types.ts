import type LogicFlow from '@logicflow/core'
import type { __Node } from '@/workflow/node'

export interface LoopNodeProperties extends __Node.NodeProperties {
  flowWidth?: number
  flowHeight?: number
  node_data?: {
    flow_id: string
  }
  flow: LogicFlow.GraphConfigData
}

// [ { flowId: 'main' } ]
// chilren: [ {}]
