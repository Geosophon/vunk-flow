import type LogicFlow from '@logicflow/core'
import { AiChatNodeConst } from '@/workflow/ai-chat-node'

export interface NodeMedia {
  value: string
  label: string
  node: LogicFlow.NodeConfig
  description?: string
}

export const nodeOptions: NodeMedia[] = [
  {
    value: AiChatNodeConst.name,
    label: AiChatNodeConst.defaultNodeProperties.stepName,
    node: AiChatNodeConst.node,
    description: '与 AI 大模型进行对话',
  },
]

export const nodeMap = nodeOptions.reduce((map, item) => {
  map[item.value] = item
  return map
}, {} as Record<string, NodeMedia>)
