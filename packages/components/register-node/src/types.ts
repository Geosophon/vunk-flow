import type { GraphModel, Model } from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { MagnetRule } from './const'
import type { RegisterNodeModel } from './Model'

export interface RegisterNodeComponentProps {
  graph: GraphModel
  node: VueNodeModel
}

export interface AnchorConfig extends Model.AnchorConfig {

  /**
   * @description 语义锚点分组。用于在物理方位变化时，仍能找到同一业务语义的锚点。
   */
  semanticGroup?: string

  magnetRule?: MagnetRule

  /**
   * @description 控制是否可以在此锚点手动创建连线
   * @link http://logicflow.cn/release/upgrade-to-v1-1#118-%E4%BB%A5%E4%B8%8B
   */
  edgeAddable?: boolean
}

export type GetDefaultAnchor = (this: RegisterNodeModel) => AnchorConfig[]
export type CreateModel = (props, ctx) => VueNodeModel
