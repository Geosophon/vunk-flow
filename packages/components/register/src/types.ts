import type { GraphModel } from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'

export interface RegisterComponentProps {
  graph: GraphModel
  node: VueNodeModel
}
