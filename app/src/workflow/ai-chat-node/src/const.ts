import type { LogicFlow } from '@logicflow/core'
import type { BaseNodeProperties } from './types'

export const name = 'ai-chat-node'

export const defaultNodeProperties: BaseNodeProperties = {
  stepName: 'AI 对话',
  config: {
    fields: [
      { label: 'AI 回答内容', value: 'answer' },
      { label: '思考过程', value: 'reasoning_content' },
    ],
  },
  showNode: true,
}

export const node: LogicFlow.NodeConfig<BaseNodeProperties> = {
  id: name,
  type: name,
  x: 0,
  y: 3000,
  properties: defaultNodeProperties,
}
