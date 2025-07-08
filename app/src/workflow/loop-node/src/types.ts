import type { __Node } from '@/workflow/node'

export interface LoopNodeProperties extends __Node.NodeProperties {
  flowWidth?: number
  flowHeight?: number
  node_data?: {
    flow_id: string
  }
}

// [ { flowId: 'main' } ]
// chilren: [ {}]
