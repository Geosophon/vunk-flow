import type { LogicFlow } from '@logicflow/core'
import type { BaseNodeProperties } from './types'

export const name = 'base-node'

export const defaultNodeProperties: BaseNodeProperties = {
  stepName: '基础节点',
  config: {
    fields: [],
  },
  showNode: true,
}

export const node: LogicFlow.NodeConfig<BaseNodeProperties> = {
  id: name,
  type: name,
  x: 360,
  y: 2761.3875,
  properties: defaultNodeProperties,
}
