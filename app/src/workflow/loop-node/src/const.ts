import type { LogicFlow } from '@logicflow/core'
import type { LoopNodeProperties } from './types'
import { AiChatNodeConst } from '@/workflow/ai-chat-node'

export const name = 'loop-node'

export const description = '循环节点'

export const defaultNodeProperties: LoopNodeProperties = {
  stepName: '循环节点11',
  config: {
    fields: [],
  },
  showNode: true,
  flowWidth: 1200,
  flowHeight: 800,

  flow: {
    nodes: [
      {
        ...AiChatNodeConst.node,
        id: 'loop-node-ai-chat',
      },
    ],
    edges: [],
  },
}

export const node: LogicFlow.NodeConfig<LoopNodeProperties> = {
  id: name,
  type: name,
  x: 1000,
  y: 0,
  properties: defaultNodeProperties,
}
