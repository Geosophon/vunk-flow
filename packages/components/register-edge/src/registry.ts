import type LogicFlow from '@logicflow/core'
import { vueNodesMap } from '@logicflow/vue-node-registry'
import { RegisterEdgeModel } from './Model'
import { RegisterEdgeView } from './View'

export type VueEdgeConfig = {
  type: string
  component: any
  effect?: (keyof LogicFlow.PropertiesType)[]
  view: any
} & Partial<LogicFlow.RegisterConfig>

export function register (config: VueEdgeConfig, lf: LogicFlow) {
  const {
    type,
    component,
    effect,
    view: CustomEdgeView,
    model: CustomEdgeModel,
  } = config

  if (!type) {
    throw new Error('You should specify type in config')
  }
  vueNodesMap[type] = {
    component,
    effect,
  }

  lf.register({
    type,
    view: CustomEdgeView || RegisterEdgeView,
    model: CustomEdgeModel || RegisterEdgeModel,
  })
}
