import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export const defaultNode: Node<NodeProperties> = createDefaultNode()

export function createDefaultNode (tr: Translate = defaultTranslate): Node<NodeProperties> {
  return {
    type: 'VkAppNodeStart',
    x: 250,
    y: 500,
    properties: {
      input: [],
      output: [
        { label: tr('vk.appNodeStart.userInput', '用户输入'), prop: 'question', type: FieldType.String },
      ],
      global: [
        { label: tr('vk.appNodeStart.currentTime', '当前时间'), prop: 'time', type: FieldType.String },
        { label: tr('vk.appNodeStart.chatHistory', '历史聊天记录'), prop: 'histories', type: FieldType.Array },
        { label: tr('vk.appNodeStart.chatId', '对话 ID'), prop: 'chatId', type: FieldType.String },
      ],
      collapsed: false,
      label: tr('vk.appNodeStart.start', '开始'),
    },
  }
}
