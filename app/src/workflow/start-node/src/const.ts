import type { LogicFlow } from '@logicflow/core'
import type { StartNodeProperties } from './types'

export const name = 'start-node'

export const defaultNodeProperties: StartNodeProperties = {
  stepName: '开始',
  config: {
    fields: [
      { label: '用户问题', value: 'question' },
    ],
    globalFields: [
      { label: '当前时间', value: 'time' },
      { label: '历史聊天记录', value: 'history_context' },
      { label: '对话 ID', value: 'chat_id' },
    ],
  },
  showNode: true,
}

export const node: LogicFlow.NodeConfig<StartNodeProperties> = {
  id: name,
  type: name,
  x: 0,
  y: 0,
  properties: defaultNodeProperties,
}
