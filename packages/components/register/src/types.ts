import type { GraphModel, Model } from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { MagnetRule } from './const'

export interface RegisterComponentProps {
  graph: GraphModel
  node: VueNodeModel
}

export interface AnchorConfig extends Model.AnchorConfig {
  magnetRule?: MagnetRule
}

export type GetDefaultAnchor = (this: VueNodeModel) => AnchorConfig[]
export type CreateModel = (props, ctx) => VueNodeModel
