import type { LogicFlow } from '@logicflow/core'
import type { BaseNodeProperties } from './types'

export const name = 'ai-chat-node'

export const description = '与 AI 大模型进行对话'

export const defaultNodeProperties: BaseNodeProperties = {
  stepName: 'AI 对话',
  config: {
    fields: [
      { label: 'AI 回答内容', value: 'answer' },
      { label: '思考过程', value: 'reasoning_content' },
    ],
  },
  showNode: true,
  width: 400,
  height: 800,
}

export const node: LogicFlow.NodeConfig<BaseNodeProperties> = {
  id: name,
  type: name,
  x: 0,
  y: 0,

  properties: defaultNodeProperties,
}
