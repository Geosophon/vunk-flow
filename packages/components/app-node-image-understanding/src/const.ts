import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export const defaultNode: Node<NodeProperties> = createDefaultNode()

export function createDefaultNode (tr: Translate = defaultTranslate): Node<NodeProperties> {
  return {
    type: 'VkAppNodeImageUnderstanding',
    x: 250,
    y: 500,
    properties: {
      input: [],
      image: [],
      prompt: '',
      system: '',
      modelId: '',
      modelParams: {},
      output: [
        { prop: 'result', label: tr('vk.appNodeImageUnderstanding.resultLabel', '图片理解结果'), type: FieldType.String },
      ],
      collapsed: false,
      label: tr('vk.appNodeImageUnderstanding.nodeName', '图片理解'),
    },
  }
}
