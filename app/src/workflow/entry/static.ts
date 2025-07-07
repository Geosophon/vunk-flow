import type LogicFlow from '@logicflow/core'
import { AiChatNodeConst } from '@/workflow/ai-chat-node'
import { LoopNodeConst } from '@/workflow/loop-node'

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
    description: AiChatNodeConst.description,
  },
  {
    value: LoopNodeConst.name,
    label: LoopNodeConst.defaultNodeProperties.stepName,
    node: LoopNodeConst.node,
    description: LoopNodeConst.description,
  },
]

export const nodeMap = nodeOptions.reduce((map, item) => {
  map[item.value] = item
  return map
}, {} as Record<string, NodeMedia>)
