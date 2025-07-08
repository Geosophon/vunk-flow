import type { LogicFlow } from '@logicflow/core'
import type { LoopNodeProperties } from './types'

export const name = 'loop-node'

export const description = '循环节点'

export const defaultNodeProperties: LoopNodeProperties = {
  stepName: '循环节点',
  config: {
    fields: [],
  },
  showNode: true,
  flowHeight: 250,
  flowWidth: 400,

}

export const node: LogicFlow.NodeConfig<LoopNodeProperties> = {
  id: name,
  type: name,
  x: 0,
  y: 3000,
  properties: defaultNodeProperties,
}
